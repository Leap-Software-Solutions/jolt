# @leap-online/jolt

## 0.11.0

### Minor Changes

- 2664fc89b3e173e1c8a6c413e68118b806574329: Add a `clearable` option to `Combobox`. A clear action appears when a value is selected and resets the value and query; `clearLabel` customises its accessible name.
- d13ce58787b825dd34e1b9b1f3ffc4a0663dd35c: Allow `CopyButton` to resolve its value on demand through `getValue`. The button shows a loading state while the request is pending and reuses the existing success and error feedback.
- 21e6c5ac6c8ed32458eaa870bdd99a08b44e9e32: Add custom and editable titles to `PageHeader`. `titleSnippet` replaces the heading content, while `editableTitle` renders the title with `InlineEdit` and reports committed values through `onTitleChange`. `InlineEdit` gains `displayClass` so embedded editors can match surrounding typography.

## 0.10.0

### Minor Changes

- 1c6a797f555e0ac25e58523f61b77890abacca14: Require labels on Checkbox and Switch so every control has an accessible name.
  Also connect Switch descriptions with `aria-describedby`.
- c0781ead2fc287b4d5518938386aec49d19ddf4c: Apply DatePicker and DateRangePicker `class` to the visible trigger, consistent
  with other controls. Use the new `calendarClass` prop to style their calendars.
- 47477bfd16006202e682df2eb5ab44a703c57d75: Rename MultiSelect's `values` and `onValuesChange` props to `value` and
  `onValueChange`, matching the other single- and multi-value controls. Update
  bindings and callbacks when upgrading.
- def7eb095bcb997f16d203e7c472cf133e335d1c: Add an `ariaLabel` prop to `Popover` so the popover surface can expose an accessible name.
- 982050c7bdebfd4d6691857d87c7f4111321a2e3: Export `DataTableSelectionMode` and `TextFieldType` from the package root so
  consumers can type the corresponding props without duplicating their unions.
- 47477bfd16006202e682df2eb5ab44a703c57d75: Rename Table's `getRowKey` prop to `getRowId`, matching DataTable.
- 5ed947abef806e30ae3b0b4b127ba8c555394058: Add a `class` prop to Tooltip. Like Popover, it styles the floating content
  and can be combined with `contentClass`.

### Patch Changes

- 123b606519d72dc7310daf3144029afac14e7ee2: Prevent disabled link-buttons from activating and match their disabled styling
  to native disabled buttons.
- 5716e0b5c78e5f8fdcb885ab9c345579c32cb85a: Document the deliberate native-attribute contracts of the low-level Button,
  Input, Textarea, and Label primitives, while keeping composite APIs curated.
- 08e8b27ee8d841f5b05cfb87c5087cc5bc56e2d4: Correct component examples and guidance to match the shipped props, snippets,
  data shapes, default variants, dependencies, and Superforms store bindings.
- 8be628162516d62cc321ebb4fa490655570e3a93: Complete JSDoc coverage for component props and shared item models so the
  package declarations and Storybook controls describe the public API accurately.
- bd728e269f954d59e0df41d80c7517744c734d00: Use the semantic foreground token for highlighted strings and attributes so
  highlighted lines and tinted diff rows retain WCAG AA text contrast.
- 591940d255259b0a87b2ac287b077f26d4921930: Use a valid semantic colour token for highlighted strings and attributes in
  light and dark themes.
- f6e56faf5c87127f8814ba8a8d23041f09fef541: Fire `onOpenChange(false)` when DatePicker, DateRangePicker, and CommandPalette
  close themselves after selection, matching their other close interactions.
- 3058fbaa2db521d7307b2e9908062ae5b7d026fa: Propagate Toggle's pressed state back to `bind:pressed` consumers.

## 0.9.0

### Minor Changes

- a5b6c928e91e88526b9ad61c86b4126c48f60262: Align field wiring across the composite form controls: `Combobox` now accepts `id`, `describedBy`, and `invalid`; `MultiSelect`, `InputOTP`, and `TagsInput` accept `name` and `required`.
- 55243d31ec636ba4cbb43f2078721289eecee0ee: Export `toggleVariants` for consumers that need to share Toggle styling, and document the `triggerProps` integration used by trigger compositions.

### Patch Changes

- 3469f8d6b70c7baf657c573f0096ef6911e492d7: Rename the `Avatar` wrapper slot from `avatar-presence` to `avatar-wrapper` so it no longer suggests a presence-only container.
- 58541df8593b4b1d60ef156187ee4e1fbc832468: Give the Combobox and MultiSelect listboxes accessible names so they remain labelled when opened.

## 0.8.0

### Minor Changes

- e2b4f37ec26969d7c70ec74476dc24439c177d39: Add `InputOTP` for fixed-length numeric one-time codes with visible slots, paste and autofill support, completion callbacks, and field wiring for invalid, described-by, and disabled states.
- ff0b8338953853cfd5d8689561ba655aded85ab6: Add `MetricTile` for compact metrics with an optional directional delta, a consumer-owned sparkline slot, and loading and error states.
- 091d33b8c8784dbccfc2d62e79ce79d21baa05e0: Add `Timeline` for grouped activity history with actor avatars, semantic marker tones, timestamps, custom markers, and link or callback activation.
- e515fc720ede8f309562319e1bc4f97a512f5115: Add `UserChip`, combining an avatar with a user name, optional metadata, presence status, and a labelled remove action.

## 0.7.0

### Minor Changes

- 68bd342710d2dc56cb7945e40081e3dd5388e1be: Add `ApprovalBar` for outbound actions that need a human decision. It renders an optional effect badge, title, description, approve/reject actions, a custom-actions snippet, resolved approved and rejected states, and a locked state that disables actions and exposes the lock reason to assistive technology.
- f28768af88c4991fad455a0cb2de260e8f3f4129: Add `ChatApprovalRequest`, an assistant-message wrapper around `ApprovalBar`. It carries the agent name, avatar, timestamp, effect, decision state, locked reason, and custom actions while keeping approval controls in the shared action footer.
- a7d705eba632fc893030b0c56eb6d131405735e0: Render `ChatMessage` and `ChatApprovalRequest` timestamps with `TimeAgo`. Their `timestamp` prop now accepts a `DateInput` instead of a preformatted string, so the relative label stays current and the absolute timestamp remains available through the native time element.
- 1baf345dd1e534bb9ca4f998144fb7fa2b02a61e: Extend `CodeBlock` with an optional numbered gutter, highlighted line ranges, and a wrap mode. Lines remain independently rendered without breaking highlight spans.
- f42f9845ff256ff62023b9ba05005c112ee3a718: Add `CommentThread` for flat review discussions: Markdown comments with author chips and `TimeAgo` timestamps, open/resolved state, quote-reply callbacks, an inline reply composer, and deep-link highlighting.
- 5f1378a07346dc747470cde58813fa0e08aa8836: Add opt-in row virtualization and selection to `DataTable`. Pass `virtualize={{ height: 320 }}` to render only the visible rows in a fixed-height scroll viewport with a sticky header; `rowHeight` sets the initial estimate and rendered rows are measured. Set `selectionMode` to `single` or `multiple`, bind `selectedIds`, and pass `getRowId` for stable row identity. Add a `loading` state with configurable skeleton rows.
- 3f3d637226fed98c2a84f7ecab76059ed4d78a47: Add `DiffViewer` for rendering Git patches in unified or split layouts. It shows file status and line totals, collapses files and hunks, handles renames, copies, binary files, mode changes, CRLF, and missing final newlines, and can reveal whitespace characters as muted markers. Syntax highlighting is inferred from file paths, with an optional `language` override, and hunk headers have a divider from the code. Export `parsePatch` and the normalised diff types for custom renderers.
- 79dbe8f3c2c749492bd3a90622db7d31e9ab5578: Export the shared `Markdown` renderer for general content surfaces. It sanitises GitHub-flavoured Markdown and highlights fenced code; `ChatMarkdown` remains the chat-labelled wrapper.
- 95b7b65820b17f5496faa4019bb2cf7c6d254657: Add `Stepper` for ordered build, review, approval, and onboarding progress. Support horizontal and vertical layouts, complete/current/pending/error states, optional descriptions, accessible current-step and status announcements, and optional `href` or `onStepActivate` navigation. Complete steps use the success colour, the current step uses info, horizontal connectors align to the step markers regardless of description length, vertical connectors sit outside linked steps, meet the markers, and are not pointer targets, vertical spacing sits on the list item rather than inside the interactive step, and linked steps highlight as one surface using the ghost button hover colours.

### Patch Changes

- 3f3d637226fed98c2a84f7ecab76059ed4d78a47: Raise the light-mode success colour contrast so success badges and diff-addition markers meet WCAG AA.

## 0.6.0

### Minor Changes

- 354fbe6294ebcbb19bdb06cd0a3498f7629a586a: Add compact count badges with configurable overflow.
- 7a54c500f015afe466ee96db0d8d1f0377469878: Add semantic badge tones and a decorative status dot.
- 8f1b92bf4021744c408e8984ff9dbabe7c6c7e95: Add a description list for label/value metadata with copy controls, layouts, and loading rows.
- df3c2c3da56e4ab31c246176ffc9e9da43204791: Add a compact feed item with leading and trailing content, unread state, and accessible row activation.
- a746d10f4f07570bd6a027cd2432e0ac29e0ae95: Add formatting utilities for relative time, durations, byte sizes, and numbers.
- 8c793bcefe3082da6068f07f9087baa3deed6ddc: Add a compact severity indicator with distinct glyphs, semantic tones, and an optional visible label.
- f5113d78d508b6eab5821de7094cfcfddf5888a9: Add a passive time-ago component with absolute timestamp fallbacks.

## 0.5.1

### Patch Changes

- b0f518dda22fe97d5d62bffb442dd92a239032b5: Rename the package to `@leap-online/jolt`, add public package metadata, and move CI and releases to GitHub Actions with npm trusted publishing.

## 0.5.0

### Minor Changes

- 4446d5bba2dda3948a04980f4785e36791291e65: Add presence statuses to `Avatar` and `AvatarGroupItem`: `online`, `away`, `busy`, and `offline`. Each status renders an accessible dot with a default or custom label. Add the semantic `success` and `success-foreground` colour tokens used by the online state.
- 0d1e02b6238f301a2439161bfa7fe82d562d7773: Add `CopyButton` for copying strings with success, failure, and unavailable-clipboard states. It announces results to screen readers, supports labelled or icon-only presentations, and uses the shared async clipboard helper.
- cd617aa44dcd42eaa8a84598471ed8f7fddb508a: Allow `Combobox` to create values from typed text. Set `creatable` and provide `createItem` to turn the current query into a value; a create row appears when the query does not match an existing label. Created values keep their label selected even before they are added to the supplied item list.
- a423af2909a99c5a1b3d8dface8f697aca651a9e: Add `EmailInput`, a `TagsInput` preset for inviting multiple addresses. It splits pasted lists on separators and whitespace, validates and normalises addresses, and ignores duplicates.
- a3ee69dc68f6772edf14056eeb7fc605a153c13b: Add `InlineEdit` for editing a single string in place. It supports single-line and multiline fields, click-to-edit and controlled editing, keyboard save and cancel, required placeholders for empty values, and a synchronous commit callback.
- 667258d1d01ce9b1fccb1f7b0f3110a76532d2f1: Add `ReactionBar` for displaying a supplied set of emoji reactions. Each reaction is an accessible toggle with a count and active state, and the component emits an updated array with optimistic count changes.
- 2d6b0a0587038db4977bd9a2d438dd8c44035506: Add `TagsInput` for arbitrary string tags with keyboard entry, paste splitting, removable chips, validation, normalisation, duplicate handling, and tag limits.

## 0.4.0

### Minor Changes

- 42541cf18d0ef75e9f2192d5fcf08e06f65a7515: Add `Lightbox`, a full-screen media viewer for images, Markdown, plain text, and source files. Source previews use `CodeBlock` with syntax highlighting, while Markdown switches between rendered and source views. Unsupported files show a fallback with a download action when a URL is available.
- 9d66669e29ef53d9bb7c8a18924d28d5632646d9: Add generic `Attachment` and `AttachmentList` components with full-chip previews, removable chips, and shared lightbox navigation. `ChatAttachments` now wraps the generic list, while `FileUpload` previews selected image, Markdown, text, and source files from local object URLs. Source language detection covers common extensions and MIME types, with syntax highlighting for JavaScript/TypeScript, Python, Rust, Go, Java, C/C++, C#, CSS, JSON, YAML, SQL, shell, HTML/XML, Dockerfile, and Makefile. Text and source previews require `content`; unsupported files open a download fallback.
- a1f4431897d23ade4975c822546cc2eb2b2f39c7: Add `SplitButton`, combining a primary action with an adjacent chevron menu. It takes typed menu entries, supports the standard button sizes and every variant except `link`, and keeps the primary and menu actions visually joined.
- ec25b4285121207c7294ca1b151bb4238e3f4256: Add an approval state to `ChatToolCall`. It adds an approval state with a split Allow control: the main action allows once, while the chevron menu offers always-allow and custom allow options. Other actions live in a separate ellipsis menu, with Deny between it and the split control. A `denied` status is available for showing the result.
- 8997df8d55041f0871614d2d3ff319a38106a48a: Add `TreeView` for recursive, keyboard-navigable hierarchies. It supports controlled expansion, single and multiple selection, optional cascading checkboxes, custom node content, and native drag-and-drop from anywhere on a row through `onMove`. The new `moveTreeNode` helper applies drop results immutably.

## 0.3.0

### Minor Changes

- b891505a47acd52ea63ebec3e9f61c7b3f65db90: Add the chat and LLM component family. `Chat` provides a batteries-included
  conversation surface with typed messages, Markdown rendering, message actions,
  copy and feedback controls, and a streaming-aware composer. The underlying
  primitives are exported separately: `ChatViewport`, `ChatMessage`,
  `ChatComposer`, `ChatMarkdown`, `ChatLoader`, `ChatActions`, `ChatToolCall`,
  `ChatReasoning`, `ChatSources`, `ChatSuggestions`, and `ChatAttachments`.

  Add `CodeBlock` with syntax highlighting and copying, `Spinner`, `Loader`,
  `Kbd`, `AvatarGroup`, and `FileUpload`. `ChatComposer` accepts a `toolbar` snippet for
  model and effort controls and an `onFiles` callback for dropped files. Markdown
  is sanitised with `sanitize-html` and code is highlighted with `highlight.js`;
  both are runtime dependencies.

## 0.2.0

### Minor Changes

- 0079e7cda52925c6a31c591a8f5fb94d5001d4f4: Add Calendar for inline single or multiple date selection, Table as a lightweight
  static table, Toggle as a standalone pressed button, and TimePicker with a
  segmented field plus popover stepper. Calendar includes an inline month/year
  picker with a year grid, a single header across multiple months, a current-day
  indicator, and consistent multi-month rows. DatePicker reuses it.
- 55532684163191c2e0b1f2b73e0ae72291f9c467: Polish component APIs and interaction details across the library. Remove
  `IconButton` in favor of `Button` with `size="icon"`; make `Badge` take
  `label` and an optional `icon`; use `children` for `Popover` content; align
  `ToggleGroup` with the Toggle styling; make horizontal `RadioGroup` layouts
  grid-based; reset the `MultiSelect` query after selection; and give `Alert`
  brand titles the brand color.

  Calendar now supports `type="range"`, a centered Today footer link, a dot
  for the current date, and selecting dates outside the visible month. Range
  selection uses a continuous grey band, with endpoints and hover states kept
  as distinct rounded cells. `DateRangePicker` is rebuilt on the range calendar,
  and the date range header includes both years when the range crosses a year.
  The TimePicker popover follows the configured granularity, hiding minutes for
  hour-only pickers and adding a seconds stepper when seconds are enabled.
  Default ToggleGroup items now have a small gap. Storybook docs and stories
  were tightened up alongside those changes.

- 3603ad70232c22408f360db86c80213c4bd81c0e: Add Menubar with typed menu entries, horizontal menu navigation, submenus,
  checkbox and radio items, shortcuts, and controlled active-menu state.
- 3603ad70232c22408f360db86c80213c4bd81c0e: Add NavigationMenu with typed panel and direct-link items, controlled open state,
  hover and keyboard support, and a combined viewport.
- 3603ad70232c22408f360db86c80213c4bd81c0e: Add ContextMenu, HoverCard, MultiSelect, Sidebar, and AppShell. ContextMenu
  reuses the typed menu entry model, HoverCard wraps the link-preview primitive,
  MultiSelect provides chip-based multiple selection, and the layout shells cover
  application chrome.
- 3603ad70232c22408f360db86c80213c4bd81c0e: Add the first pattern components: ConfirmDialog for destructive confirmation flows,
  EmptyState for consistent no-data states, and PageHeader for page-level titles,
  breadcrumbs, and actions.

## 0.1.0

### Minor Changes

- 0e015665760ad9ac20dcc0c0185dfe603f501428: Add the data and integration wave: Sheet, DatePicker, DateRangePicker, Toast,
  CommandPalette, DataTable, and ScrollArea. Add createForm for valibot-backed
  plain Svelte forms and toFieldErrors for mapping Superforms errors into the
  field wrappers. DataTable uses TanStack Table, Toast uses svelte-sonner, and
  the date components use @internationalized/date as a runtime dependency.
- 6e55c62e75912e275fce835d4bfc1cb31d4d7fe9: Add the forms and navigation wave: Textarea, RadioGroup, Slider, ToggleGroup,
  Accordion, Collapsible, Popover, Pagination, Breadcrumb, and Progress. Add
  TextField, TextareaField, SelectField, and CheckboxField wrappers that own label,
  hint, error, and ARIA wiring. Add Installation, Typography, and Accessibility
  foundations pages and update the component guidelines.
- 8dc8a4a3fb5f27f2126e9b1f800c3a04e029c1ae: Add the pattern-setting component wave: Select, Combobox, DropdownMenu, Tabs,
  Card, Alert, Avatar, Checkbox, Switch, and Skeleton. Select and Combobox are
  generic over their item types; DropdownMenu uses a discriminated item union;
  Tabs, Select, Combobox, and DropdownMenu share the typed item and snippet
  conventions documented under Foundations/Component guidelines. Presentational
  components expose curated props rather than inheriting every HTML attribute,
  and Alert borders use the same stronger outline treatment.

### Patch Changes

- Refine the Storybook taxonomy and accordion styling: put Introduction first in Foundations,
  move ToggleGroup to Actions, move Accordion to Layout, add a Feedback category for
  Alert, Progress, Skeleton, and Toast, move Form tooling under Patterns, and use the
  Collapsible hover treatment for accordion triggers.
- 0e015665760ad9ac20dcc0c0185dfe603f501428: Fix the M2 review findings: tighten the field wrapper prop surfaces, fix the
  horizontal radio story, soften the Collapsible hover, remove the duplicate
  Pagination story, collapse long breadcrumbs into an overflow menu, give
  Collapsible triggers horizontal padding, centre vertical slider tracks and
  thumbs, and keep the Dialog close button and footer visible while the body
  scrolls.
- c1e6c6be72a2701f64e893b6709d732684a982b1: Polish base controls: raise light-mode muted text contrast to WCAG AA, lift the
  dark secondary surface, strengthen outline borders on buttons and badges,
  animate input focus rings with reduced-motion support, give invalid inputs a
  clear destructive focus ring, keep long dialog content scrollable, and keep
  Badge and Separator props narrow.
