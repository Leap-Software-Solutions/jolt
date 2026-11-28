export type DiffFileStatus =
	'added' | 'deleted' | 'modified' | 'renamed' | 'copied' | 'mode-changed';

export type DiffLineKind = 'context' | 'add' | 'delete';

export type DiffLine = {
	/** Discriminant for the item variant. */
	kind: DiffLineKind;
	/** Raw line content. */
	content: string;
	/** Line number in the old file. */
	oldLine?: number;
	/** Line number in the new file. */
	newLine?: number;
	/** Whether the file is missing a final newline. */
	noNewline?: boolean;
};

export type DiffHunk = {
	/** Raw hunk header. */
	header: string;
	/** Start line in the old file. */
	oldStart: number;
	/** Number of lines in the old hunk. */
	oldLines: number;
	/** Start line in the new file. */
	newStart: number;
	/** Number of lines in the new hunk. */
	newLines: number;
	/** Lines in the hunk. */
	lines: DiffLine[];
};

export type DiffFile = {
	/** Path in the old file, or null for an added file. */
	oldPath: string | null;
	/** Path in the new file, or null for a deleted file. */
	newPath: string | null;
	/** Current status. */
	status: DiffFileStatus;
	/** Whether the file is binary. */
	binary: boolean;
	/** Number of added lines. */
	additions: number;
	/** Number of removed lines. */
	deletions: number;
	/** File mode before the change. */
	oldMode?: string;
	/** File mode after the change. */
	newMode?: string;
	/** Rename similarity percentage. */
	similarity?: number;
	/** Hunks in the file. */
	hunks: DiffHunk[];
};

export type DiffViewMode = 'unified' | 'split';
