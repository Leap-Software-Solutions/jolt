`TreeView` renders a recursive, keyboard-navigable hierarchy. Use it for file trees, category structures, and nested resources that need expansion, selection, or optional checkboxes.

## Usage

```svelte
<TreeView {nodes} bind:expandedIds bind:selectedIds ariaLabel="Project files" />
```

Selection can be single or multiple. Set `checkable` for tri-state selection and `cascade={false}` to make checkbox changes independent. With `draggable`, `onMove` receives the proposed move; apply it with the exported `moveTreeNode` helper.

## Accessibility

Rows expose their level, expansion state, selection, and checked state. Keyboard navigation follows the tree pattern, and the `node` snippet receives the state it needs to render safely. Dragging starts anywhere on a row but is not the only way to operate the tree.

## Related

Use `Sidebar` for navigation chrome, `DataTable` for flat rows, and `TreeView` when hierarchy is the point.
