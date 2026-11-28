import type { Component, Snippet } from 'svelte';

export type TreeIcon = Component<{ class?: string }>;

export type TreeNode = {
	/** Stable node identifier. */
	id: string;
	/** Visible label. */
	label: string;
	/** Icon rendered with the component. */
	icon?: TreeIcon;
	/** Child nodes. */
	children?: TreeNode[];
	/** Disables the control. */
	disabled?: boolean;
};

export type TreeSelectionMode = 'none' | 'single' | 'multiple';

export type TreeCheckState = 'checked' | 'unchecked' | 'indeterminate';

export type TreeNodeMove = {
	/** Stable node identifier. */
	id: string;
	/** ID of the parent node, or null at the root. */
	parentId: string | null;
	/** Position within the parent node. */
	index: number;
};

export type TreeViewSlotProps = {
	/** Node being rendered. */
	node: TreeNode;
	/** Depth of the node in the tree. */
	level: number;
	/** Whether the node is expanded. */
	expanded: boolean;
	/** Whether the node is selected. */
	selected: boolean;
	/** Whether the control is checked. */
	checked: TreeCheckState;
};

export type Props = {
	/** Tree nodes rendered by the component. */
	nodes: TreeNode[];
	/** IDs of expanded nodes. */
	expandedIds?: string[];
	/** IDs of selected rows. */
	selectedIds?: string[];
	/** IDs of checked nodes. */
	checkedIds?: string[];
	/** Selection behaviour for rows. */
	selectionMode?: TreeSelectionMode;
	/** Whether rows expose checkboxes. */
	checkable?: boolean;
	/** Whether checking a node also checks its descendants. */
	cascade?: boolean;
	/** Whether nodes can be dragged. */
	draggable?: boolean;
	/** Accessible label when no visible label is present. */
	ariaLabel?: string;
	/** Rendered when there are no items to show. */
	empty?: Snippet;
	/** Renders one tree node. */
	node?: Snippet<[TreeViewSlotProps]>;
	/** Called when the expanded nodes change. */
	onExpandedChange?: (ids: string[]) => void;
	/** Called when the selected rows change. */
	onSelectionChange?: (ids: string[]) => void;
	/** Called when the checked state changes. */
	onCheckedChange?: (ids: string[]) => void;
	/** Called when an item is selected. */
	onSelect?: (node: TreeNode) => void;
	/** Called when a node is moved. */
	onMove?: (move: TreeNodeMove) => void;
	/** Additional classes for the outer element. */
	class?: string;
	/** Additional classes for each row. */
	rowClass?: string;
};
