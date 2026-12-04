# Frontend component inventory

This document tracks UI primitives and composite components for the frontend
and describes how to use implemented components. Names describe responsibilities. They do not require separate files or packages.
Use existing components, semantic HTML, or CSS when these meet the need.

Follow the [Stitch interpretation rules](../docs/design/stitch/README.md#using-the-references).
Screen examples do not establish feature requirements. Entries marked `Review`
need a scope decision before implementation.

## Status

Implementation and specification status are independent:

| Field | Value | Meaning |
| --- | --- | --- |
| Implementation | Implemented | Component code exists. |
| Implementation | Planned | Included in the implementation scope; code does not exist yet. |
| Implementation | Review | Candidate; inclusion depends on a scope decision or a stated condition. |
| Implementation | Deferred | Postponed in favor of the current approach. |
| Specification | Baseline | Linked references define a starting point, not a complete behavior specification. |
| Specification | Pending | The purpose is known, but detailed behavior or presentation remains open. |

Update this inventory when scope, specifications, or implementation status change.
Keep examples in Storybook and change history in Git. To add a shadcn component,
follow the [frontend README](README.md#adding-shadcn-components).

## UI primitives

| Component | Implementation | Specification | Purpose and references |
| --- | --- | --- | --- |
| Button | Implemented | Baseline | Actions and icon buttons. [Code](src/components/ui/button.tsx), [stories](src/components/ui/button.stories.ts), [usage](#button). |
| Input | Implemented | Baseline | Single-line input. [Code](src/components/ui/input.tsx), [stories](src/components/ui/input.stories.ts), [usage](#input). |
| Card | Implemented | Baseline | Memo, search result, and tag surfaces. [Code](src/components/ui/card.tsx), [stories](src/components/ui/card.stories.tsx), [usage](#card). |
| Badge / Chip | Implemented | Baseline | Tags and counts, including active states. [Code](src/components/ui/badge.tsx), [stories](src/components/ui/badge.stories.tsx), [usage](#badge). |
| Checkbox | Implemented | Baseline | Checklist state. [Code](src/components/ui/checkbox.tsx), [stories](src/components/ui/checkbox.stories.tsx), [usage](#checkbox). |
| Kbd | Planned | Baseline | Shortcut hints in search fields and the quick switcher. [Component rules](../docs/design/stitch/cognitive_architecture/dark/DESIGN.md#components). |
| InputGroup | Planned | Baseline | Input with an icon, shortcut hint, or clear action. [Search HTML](../docs/design/stitch/search/code.html). |
| Select | Planned | Baseline | Search result sort selection. [Search HTML](../docs/design/stitch/search/code.html). |
| Toggle / ToggleGroup | Planned | Baseline | Selected view mode. [Tags HTML](../docs/design/stitch/tag/code.html). |
| Separator | Implemented | Baseline | Card, panel, and toolbar divisions. [Code](src/components/ui/separator.tsx), [stories](src/components/ui/separator.stories.tsx), [usage](#separator). |
| Dialog | Planned | Baseline | Quick switcher modal. [Overlay and component rules](../docs/design/stitch/cognitive_architecture/dark/DESIGN.md). |
| Command / Listbox | Planned | Baseline | Searchable quick switcher results with keyboard selection. [Component rules](../docs/design/stitch/cognitive_architecture/dark/DESIGN.md#components). |
| Sheet | Implemented | Baseline | Edge panel for navigation on smaller screens. [Code](src/components/ui/sheet.tsx), [stories](src/components/ui/sheet.stories.tsx), [usage](#sheet). |
| Textarea | Planned | Pending | Raw Markdown input. Define sizing, scrolling, and keyboard behavior for the editor. See the [editor scope decision](../docs/design/stitch/README.md#editor-scope). |
| Highlight | Planned | Baseline | Search matches in memo snippets. [Search HTML](../docs/design/stitch/search/code.html). |
| Switch | Review | Baseline | Boolean properties if the corresponding features are included. [Editor HTML](../docs/design/stitch/editor/code.html). |
| Breadcrumb | Review | Baseline | Memo location if a hierarchy is included. [Editor HTML](../docs/design/stitch/editor/code.html). |

## Composite components

Composite components combine UI primitives with application content and behavior.

| Component | Implementation | Specification | Responsibility and references |
| --- | --- | --- | --- |
| AppShell | Planned | Baseline | Navigation, workspace, and responsive layout. [Layout rules](../docs/design/stitch/cognitive_architecture/dark/DESIGN.md#layout--spacing). |
| SidebarNavigation / NavigationItem | Planned | Baseline | Navigation links and active state. [Component rules](../docs/design/stitch/cognitive_architecture/DESIGN.md#components). |
| MobileHeader / MobileNavigation | Planned | Baseline | Compact header and navigation drawer. [Dashboard HTML](../docs/design/stitch/dashboard/code.html), [layout rules](../docs/design/stitch/cognitive_architecture/dark/DESIGN.md#layout--spacing). |
| MemoSearchField / TagSearchField | Planned | Baseline | Search inputs with contextual controls. [Dashboard HTML](../docs/design/stitch/dashboard/code.html), [tags HTML](../docs/design/stitch/tag/code.html). |
| QuickSwitcher | Planned | Baseline | Modal search with recent queries and memo results. [Component rules](../docs/design/stitch/cognitive_architecture/dark/DESIGN.md#components). |
| MemoGrid | Planned | Baseline | Responsive memo card collection. [Layout rules](../docs/design/stitch/cognitive_architecture/dark/DESIGN.md#layout--spacing). |
| MemoCard / ChecklistPreview | Planned | Baseline | Memo title, content preview, metadata, and checklist content. [Dashboard HTML](../docs/design/stitch/dashboard/code.html). |
| TagChip / MemoMetadata | Implemented | Baseline | Tag chips, and memo dates with their tags. [TagChip code](src/components/tag-chip.tsx) and [stories](src/components/tag-chip.stories.tsx), [MemoMetadata code](src/components/memo-metadata.tsx) and [stories](src/components/memo-metadata.stories.tsx), [usage](#tagchip-and-memometadata). |
| SearchResultsHeader / SearchSortControl | Planned | Baseline | Result count and sort selection. [Search HTML](../docs/design/stitch/search/code.html). |
| SearchResultCard / SearchResultSnippet | Planned | Baseline | Memo match preview with highlighted query text. [Search HTML](../docs/design/stitch/search/code.html). |
| EditorHeader | Planned | Baseline | Editor actions and save status. Confirm individual actions against application scope. [Editor HTML](../docs/design/stitch/editor/code.html). |
| MarkdownEditor | Planned | Pending | Raw Markdown editing with Textarea. Define editing behavior under the [editor scope decision](../docs/design/stitch/README.md#editor-scope). |
| MarkdownContent | Planned | Pending | Read-only memo content using a Markdown renderer and Typeset. Define supported Markdown and renderer behavior. See [content styling](#content-styling-and-optional-code-components). |
| ViewModeControl | Planned | Baseline | Grid or list selection. [Tags HTML](../docs/design/stitch/tag/code.html). |
| TagCard / TagCollection | Planned | Baseline | Selectable tags with memo counts. [Tags HTML](../docs/design/stitch/tag/code.html). |
| TaggedMemoList | Planned | Baseline | Memo previews for the selected tag. [Tags HTML](../docs/design/stitch/tag/code.html). |
| MemoPropertiesPanel | Review | Baseline | Property controls and document information. Confirm each property against application scope. [Editor HTML](../docs/design/stitch/editor/code.html). |
| DocumentOutline | Review | Baseline | Heading navigation if included in the editor scope. [Editor HTML](../docs/design/stitch/editor/code.html). |
| MarkdownPreview | Review | Pending | Rendered preview if added to the editor. Decide whether to provide it and how to switch or arrange views. |
| RichTextEditor | Deferred | Baseline | Rich text editing. See the [editor scope decision](../docs/design/stitch/README.md#editor-scope). |
| FormattingToolbar | Deferred | Baseline | Rich text formatting controls. [Editor reference](../docs/design/stitch/editor/code.html). |

## Required components with pending specifications

These components are required. Stitch does not define their detailed behavior
or presentation. Resolve the open points before implementing each component.

| Component | Kind | Implementation | Specification | Purpose and open points |
| --- | --- | --- | --- | --- |
| Tooltip | UI | Planned | Pending | Explain icon actions. Define triggers, delay, placement, and keyboard and touch behavior. |
| Popover | UI | Planned | Pending | Container for tag selection. Define placement, dismissal, and focus behavior with TagPicker. |
| Combobox | UI | Planned | Pending | Search and select tags. Define matching, keyboard behavior, and selection feedback with TagPicker. |
| TagPicker | Composite | Planned | Pending | Add memo tags with Popover and Combobox. Define multiple selection, duplicate handling including letter case, allowed characters, and whether users can create tags. |
| Skeleton / Spinner | UI | Planned | Pending | Show loading. Define where each applies, display timing, and accessible status text. |
| EmptyState | Composite | Planned | Pending | Explain empty memo, tag, and search results. Define copy and available actions for each context. |
| Error and status feedback | UI / composite; split pending | Planned | Pending | Show progress, success, and failure. Define inline messages versus notifications, persistence, dismissal, retries, and assistive announcements. |

Choose concrete feedback components, such as Alert, StatusMessage, or Toast,
when their use cases are specified. A single Notification component is not yet
an agreed interface.

## Content styling and optional code components

Use a Markdown renderer and [shadcn Typeset](https://ui.shadcn.com/docs/typeset)
for basic rendered content, including inline code and code blocks. Typeset
provides styles; it does not parse Markdown. Adapt its styles to the
[Stitch code rules](../docs/design/stitch/cognitive_architecture/dark/DESIGN.md#components).
Language headers can be added in the renderer's code block output.

| Component | Implementation | Specification | Adoption condition |
| --- | --- | --- | --- |
| InlineCode / CodeBlock | Review | Pending | Optional. Add dedicated components when copy actions or other behavior requires a reusable component interface. |

Define the required behavior before adopting dedicated code components.
The [shadcn Code Block](https://ui.shadcn.com/docs/components/base/code-block)
is a candidate when those conditions apply.

## Component usage

Describe non-obvious props, accessibility requirements, and styling constraints
of implemented components. Storybook shows their variants and states.

### Button

Import `Button` from `@/components/ui/button`. Its API follows shadcn and its
styles follow the
[Stitch button decisions](../docs/design/stitch/README.md#button-treatments).

Set `type="submit"` for form submission. Provide an accessible name such as
`aria-label` for icon-only buttons. See the [Button stories](src/components/ui/button.stories.ts)
for variants and states in both themes. Style disabled Base UI buttons with
`data-disabled` to also cover `focusableWhenDisabled`.

### Input

Import `Input` from `@/components/ui/input`. It accepts native input props.
Use `defaultValue` for an uncontrolled input. For a controlled input, update
`value` in `onChange`. The native `size` prop is a character count.

Provide a visible label linked with `htmlFor` and `id`, or an `aria-label`.
Use `aria-invalid` with `aria-describedby` to associate an error message.
See the [Input stories](src/components/ui/input.stories.ts) for input types,
disabled and read-only states, errors, and keyboard focus in both themes.

### Card

Import `Card` and its parts from `@/components/ui/card`. Its API follows shadcn
without the `size` prop. Its styles follow the
[Stitch card decisions](../docs/design/stitch/README.md#card-treatments).

`CardTitle` renders a `div`. Put a heading element in it when the title
introduces the card content.

Set `interactive` only on cards that are one link or button target, such as
cards that open or select content. This prop changes only styles. The composite
component provides the link or button and its action:

- Put the link or button in the title, and stretch it over the card with
  `after:absolute after:inset-0`. Keep its focus indicator.
- Do not set a cursor on the card. The stretched link or button shows it.
- Give other controls in the card `relative z-10` to keep them above the
  stretched area.

See the [Card stories](src/components/ui/card.stories.tsx) for compositions and
keyboard focus in both themes.

### Badge

Import `Badge` from `@/components/ui/badge`. Its API follows shadcn with only
the `default` and `active` variants. It adds a `size` prop: use `default` for
tags and `sm` for counts. Its styles follow the
[Stitch chip decisions](../docs/design/stitch/README.md#badge-and-chip-treatments).

Badge renders a `span`. To make a chip interactive, pass a link or button with
`render`, for example `render={<a href="..." />}`. Only these elements get
hover styles and keyboard focus. The `active` variant changes only styles. For
a filter toggle, set `aria-pressed` on the button.

See the [Badge stories](src/components/ui/badge.stories.tsx) for variants,
interactive chips, keyboard focus, and chips on a card in both themes.

### Checkbox

Import `Checkbox` from `@/components/ui/checkbox`. Its API follows shadcn and
the Base UI Checkbox root. Its styles follow the
[Stitch checkbox decisions](../docs/design/stitch/README.md#checkbox-treatments).
Use `defaultChecked` for an uncontrolled checkbox.
For a controlled checkbox, update `checked` in `onCheckedChange`.
Do not use `indeterminate`. It shows the check icon in an unchecked box.

Wrap the checkbox and its text in a `label`, or provide an `aria-label`.
Checkbox styles only the box. To style the text of checked items, put the text
in an element after the checkbox and use `peer-data-checked:`.

See the [Checkbox stories](src/components/ui/checkbox.stories.tsx) for states,
labels, keyboard focus, and checkboxes on a card in both themes.

### Separator

Import `Separator` from `@/components/ui/separator`. Its API follows shadcn and
the Base UI Separator. Its styles follow the
[Stitch divider decision](../docs/design/stitch/README.md#dividers).

Separator renders a `div` with the `separator` role, so assistive technology
announces it. Use it between groups of content or toolbar controls. For the
edge of a container, use a border instead.

Separator stretches across its container. Place a horizontal separator in a
block layout, a flex column, or a grid. Place a vertical separator in a flex row
or a grid. In other layouts, it has no length and is not visible. Use margin
classes to shorten it or to add space around it.

Separator draws its line with a border. To change the line color, use a
`border-*` color class. To change the thickness, use `data-horizontal:border-t-2`
or `data-vertical:border-l-2`. Border width classes without these variants do
not override the orientation styles. Do not use `bg-*` or size classes.

See the [Separator stories](src/components/ui/separator.stories.tsx) for both
orientations and separators in sections, toolbars, and cards in both themes.

### Sheet

Import `Sheet` and its parts from `@/components/ui/sheet`. Its API follows
shadcn and the Base UI Dialog. Its styles follow the
[Stitch overlay decisions](../docs/design/stitch/README.md#overlays).

Put a `SheetTitle` in each sheet. It gives the sheet its accessible name.
To hide the title, add `sr-only` to it. To render a trigger or close action as
a styled button, pass `render={<Button />}` to `SheetTrigger` or `SheetClose`.

Set `side="left"` for navigation. The width classes of `SheetContent` apply
only to the current side. To change the width, use a class with the same side
variant, for example `data-[side=left]:w-sidebar-width`. A class without the
variant does not override the default width. On screens 640px and wider, the
default maximum width is 384px. To make a wider sheet, also set the maximum
width with the same variants, for example `data-[side=left]:sm:max-w-md`.

See the [Sheet stories](src/components/ui/sheet.stories.tsx) for each side,
navigation, and keyboard focus in both themes.

### TagChip and MemoMetadata

Import `TagChip` from `@/components/tag-chip` and `MemoMetadata` from
`@/components/memo-metadata`.

TagChip shows one tag after a `#` prefix. Pass `tag` without the prefix, in its
stored letter case. TagChip accepts Badge props except `size` and `children`.
For interactive chips and filter toggles, follow the [Badge usage](#badge).
TagChip truncates long tag names to the width of its container.

MemoMetadata shows the creation date of a memo and its tags. It formats the
date in the reader's locale and puts the tags in a list. Its tags are not
interactive. Its items wrap. To put the date and the tags at opposite ends, as
in a card footer, add `w-full justify-between`.

See the [TagChip stories](src/components/tag-chip.stories.tsx) and the
[MemoMetadata stories](src/components/memo-metadata.stories.tsx) for long tag
names, a card footer, and the editor in both themes.
