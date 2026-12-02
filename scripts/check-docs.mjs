import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'svelte/compiler';
import ts from 'typescript';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(root);

const errors = [];
const SVELTE_SCRIPT_PATTERN = /<script\b[^>]*>([\s\S]*?)<\/script>/g;
const SVELTE_FENCE_PATTERN = /```svelte\n([\s\S]*?)```/g;

function collectFiles(directory, predicate) {
	if (!fs.existsSync(directory)) return [];

	const files = [];
	for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
		const file = path.join(directory, entry.name);
		if (entry.isDirectory()) {
			files.push(...collectFiles(file, predicate));
		} else if (predicate(entry.name)) {
			files.push(file);
		}
	}
	return files.sort();
}

function relative(file) {
	return path.relative(root, file);
}

function lineAt(source, offset) {
	return source.slice(0, offset).split('\n').length;
}

function normaliseType(type) {
	if (ts.isParenthesizedTypeNode(type)) return normaliseType(type.type);
	return type;
}

function getJSDocErrors(file) {
	const source = fs.readFileSync(file, 'utf8');
	const isSvelte = file.endsWith('.svelte');
	const scripts = isSvelte
		? [...source.matchAll(SVELTE_SCRIPT_PATTERN)].map((match) => match[1])
		: [source];
	const fileErrors = [];

	for (const script of scripts) {
		const ast = ts.createSourceFile(file, script, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
		for (const statement of ast.statements) {
			if (!ts.isTypeAliasDeclaration(statement)) continue;
			if (!statement.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword)) {
				continue;
			}

			function visit(type) {
				type = normaliseType(type);
				if (ts.isIntersectionTypeNode(type) || ts.isUnionTypeNode(type)) {
					type.types.forEach(visit);
					return;
				}
				if (!ts.isTypeLiteralNode(type)) return;

				for (const member of type.members) {
					if (!(ts.isPropertySignature(member) || ts.isMethodSignature(member))) continue;
					if (ts.getJSDocCommentsAndTags(member).length > 0) continue;

					const memberName = member.name?.getText(ast) ?? '(computed)';
					const offset = isSvelte
						? source.indexOf(script) + member.getStart(ast)
						: member.getStart(ast);
					fileErrors.push(
						`${relative(file)}:${lineAt(source, offset)} ${statement.name.text}.${memberName} needs JSDoc`,
					);
				}
			}

			visit(statement.type);
		}
	}

	return fileErrors;
}

function createComponentApi() {
	const entry = path.join(root, 'dist/index.d.ts');
	if (!fs.existsSync(entry)) {
		throw new Error('dist/index.d.ts is missing. Run pnpm build before check:docs.');
	}

	const program = ts.createProgram([entry], {
		module: ts.ModuleKind.ESNext,
		moduleResolution: ts.ModuleResolutionKind.Bundler,
		skipLibCheck: true,
		strict: true,
		target: ts.ScriptTarget.ES2022,
	});
	const checker = program.getTypeChecker();
	const source = program.getSourceFile(entry);
	if (!source) throw new Error('Could not load dist/index.d.ts.');

	const moduleSymbol = checker.getSymbolAtLocation(source);
	if (!moduleSymbol) throw new Error('Could not resolve the package root exports.');

	const components = new Map();
	for (const symbol of checker.getExportsOfModule(moduleSymbol)) {
		if (!symbol.name.endsWith('Props')) continue;
		const componentName = symbol.name.slice(0, -'Props'.length);
		const type = checker.getDeclaredTypeOfSymbol(symbol);
		components.set(componentName, new Set(type.getProperties().map((property) => property.name)));
	}
	return components;
}

function getSnippetName(node) {
	return node.expression?.type === 'Identifier' ? node.expression.name : undefined;
}

function checkExampleNode(node, context, nearestComponent) {
	if (!node || typeof node !== 'object') return;

	let currentComponent = nearestComponent;
	if (node.type === 'Component') {
		if (context.components.has(node.name)) {
			const component = context.components.get(node.name);
			for (const attribute of node.attributes ?? []) {
				if (attribute.type !== 'Attribute' && attribute.type !== 'BindDirective') continue;
				if (component.has(attribute.name)) continue;
				context.errors.push(
					`${context.location(attribute.start)} <${node.name}> has no public prop '${attribute.name}'`,
				);
			}
		}
		currentComponent = context.components.get(node.name) ? node : nearestComponent;
	}

	if (node.type === 'SnippetBlock' && currentComponent) {
		const snippetName = getSnippetName(node);
		const component = context.components.get(currentComponent.name);
		if (snippetName && !component.has(snippetName)) {
			context.errors.push(
				`${context.location(node.start)} <${currentComponent.name}> has no '${snippetName}' snippet prop`,
			);
		}
	}

	for (const value of Object.values(node)) {
		if (Array.isArray(value)) {
			for (const child of value) checkExampleNode(child, context, currentComponent);
		} else if (value && typeof value === 'object') {
			checkExampleNode(value, context, currentComponent);
		}
	}
}

function checkDocumentationFile(file, components) {
	const source = fs.readFileSync(file, 'utf8');
	let exampleCount = 0;

	for (const match of source.matchAll(SVELTE_FENCE_PATTERN)) {
		const code = match[1];
		const codeStart = match.index + match[0].indexOf(code);
		let ast;
		try {
			ast = parse(code, { modern: true });
		} catch (error) {
			const message = error instanceof Error ? error.message.split('\n')[0] : String(error);
			errors.push(`${relative(file)}:${lineAt(source, codeStart)} ${message}`);
			continue;
		}

		exampleCount++;
		checkExampleNode(ast, {
			components,
			errors,
			location(offset) {
				return `${relative(file)}:${lineAt(source, codeStart + offset)}`;
			},
		});
	}

	return exampleCount;
}

function checkStoryWiring(storyFiles) {
	for (const story of storyFiles) {
		const docs = story.replace(/\.stories\.svelte$/, '.docs.md');
		if (!fs.existsSync(docs)) {
			errors.push(`${relative(story)} needs ${relative(docs)}`);
			continue;
		}

		const source = fs.readFileSync(story, 'utf8');
		const docsImport = `./${path.basename(docs)}?raw`;
		if (!source.includes(docsImport)) {
			errors.push(`${relative(story)} does not import ${docsImport}`);
		}
		if (!/description:\s*{\s*component:\s*componentDocs/.test(source)) {
			errors.push(`${relative(story)} does not pass componentDocs to docs.description.component`);
		}
		if (!/tags:\s*\[\s*'autodocs'\s*\]/.test(source)) {
			errors.push(`${relative(story)} needs the autodocs tag`);
		}
	}
}

const componentSourceFiles = collectFiles(
	path.join(root, 'src/lib/components'),
	(name) =>
		(name.endsWith('.svelte') && !name.includes('.test.') && !name.endsWith('.stories.svelte')) ||
		name === 'types.ts',
);
const sharedTypeFiles = collectFiles(path.join(root, 'src/lib/types'), (name) =>
	name.endsWith('.ts'),
);
const documentationFiles = [
	...collectFiles(path.join(root, 'src/lib/components'), (name) => name.endsWith('.docs.md')),
	...collectFiles(path.join(root, 'src/docs'), (name) => name.endsWith('.mdx')),
];
const storyFiles = collectFiles(path.join(root, 'src/lib/components'), (name) =>
	name.endsWith('.stories.svelte'),
);

for (const file of [...componentSourceFiles, ...sharedTypeFiles]) {
	errors.push(...getJSDocErrors(file));
}

const components = createComponentApi();
let exampleCount = 0;
for (const file of documentationFiles) {
	exampleCount += checkDocumentationFile(file, components);
}
checkStoryWiring(storyFiles);

if (errors.length > 0) {
	console.error(`Documentation checks failed:\n\n${errors.join('\n')}`);
	process.exitCode = 1;
} else {
	console.log(
		`Documentation checks passed: ${components.size} prop types, ${exampleCount} Svelte examples, ${storyFiles.length} story/docs pairs.`,
	);
}
