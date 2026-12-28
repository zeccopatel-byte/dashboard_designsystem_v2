# @avistar/dashboard-ds: React + TypeScript

Avistar Dashboard Design System v2 as typed React components.

- Nothing here is a redesign. The CSS, tokens, icons, nav glyphs, mascots and 3D icons are **generated** from the design system source in `../ds/` (the same `av-lib.js` the docs site at dashboarddesignsystemv2.vercel.app runs). The components emit the exact `av-*` markup that the docs document.
- Live showcase: `/react-showcase/` on the docs site, or `npm run dev` here.

## The whole dashboard in one component

```tsx
import '@avistar/dashboard-ds/styles.css';
import { ThemeProvider, ToastProvider, DashboardApp } from '@avistar/dashboard-ds';

<ThemeProvider storageKey="av-theme"><ToastProvider><DashboardApp /></ToastProvider></ThemeProvider>
```

Every page takes `data` (shaped like `sampleData`) and `onNavigate`, so engineers swap the sample data for API responses and plug in their router (`page` / `onPageChange` on `DashboardApp`). The sample data is illustrative only.

## Install and set up

```bash
cd react && npm install && npm run build   # dist/: index.js, styles.css, assets/, types/
```

```tsx
// index.html: fonts
// <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">

import '@avistar/dashboard-ds/styles.css';
import { ThemeProvider, ToastProvider, DashboardLayout, defaultNavSections, PageHeader, Button } from '@avistar/dashboard-ds';

export function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="av-theme">
      <ToastProvider>
        <DashboardLayout sidebar={{ sections: defaultNavSections, activeId: 'overview' }}>
          <PageHeader eyebrow="Tidewell · 2 accounts" title="Overview" actions={<Button kind="primary" icon="play">Run scan</Button>} />
        </DashboardLayout>
      </ToastProvider>
    </ThemeProvider>
  );
}
```

`react` and `react-dom` (18 or 19) are peer dependencies. Images ship as files in `dist/assets` and are imported by path, so your bundler (Vite, webpack, Next) fingerprints them.

## Themes

`ThemeProvider` sets `data-theme` on `<html>` (or on its own wrapper with `scope="wrapper"`) and renders the `.av-root` container. `useTheme()` returns `{ theme, resolvedTheme, setTheme, toggleTheme }`. Settings: `dark` (default), `light`, `system`. `storageKey` remembers the choice.

## Tokens

```ts
import { colorTokens, baseTokens, typeScale, primitives, tokens, cssVar, colorValue, typeStyle } from '@avistar/dashboard-ds';

<div style={{ background: cssVar('--av-layer-01'), borderRadius: cssVar('--av-radius-2xl') }} />
colorValue('--av-text-primary', 'light');  // '#141414' (canvas, PDF, email)
<h1 style={typeStyle('heading-01')}>Overview</h1>
```

Token names are typed (`ColorTokenName`, `BaseTokenName`, `TypeStyleId`).

## Responsive behavior

Breakpoints are container queries on `.av-root`: under 900px the sidebar becomes a drawer, under 640px top-bar crumbs hide, under 560px actions and modal footers stack, tables turn into cards. Components follow the space they get, not the window.

## What's included

| Area | Exports |
|---|---|
| Foundations | `ThemeProvider`, `useTheme`, tokens, `Icon` (45 line icons), `NavGlyph`, `brandMark`, `wordmark`, `providerLogos`, `mascots`, `icons3d` |
| Actions | `Button`, `IconButton`, `Link`, `MenuButton`, `SplitButton` |
| Display | `Tag`, `FilterChip`, `RemovableChip`, `StatusDot`, `Avatar`, `AvatarStack`, `UserChip`, `Tile`, `ClickableTile`, `SelectableTile`, `CodeSnippet`, `InlineCode`, `Steps`, `Accordion` |
| Navigation | `Breadcrumb`, `Tabs` (line / pill / vertical, ⋯ overflow), `ContentSwitcher`, `Pagination`, `LoadMore`, `Sidebar`, `TopBar`, `AccountSwitcher`, `NotificationBell` |
| Forms | `Field`, `TextInput`, `PasswordInput`, `TextArea`, `NumberInput`, `Search`, `Select`, `Dropdown`, `Checkbox`, `Fieldset`, `RadioGroup`, `Toggle`, `Slider`, `DatePicker`, `Calendar`, `DatePresets`, `FileDropzone`, `FileItem`, `Form`, `FormRow`, `FormSection`, `FormActions`, `SettingRow` |
| Overlays | `Menu`, `MenuItem`, `Modal`, `SideSheet`, `SidePanel`, `Popover`, `PopoverPanel`, `Tooltip`, `Definition`, `Toggletip`, `Portal` |
| Feedback | `InlineNotification`, `Toast`, `ToastProvider`, `useToast`, `ProgressBar`, `Spinner`, `InlineLoading`, `Skeleton`, `ProcessingState`, `ProcessingTray`, `EmptyState` |
| Data | `DataTable` (typed columns, sort, selection, batch actions), `TableIdentity`, `GridTable` (v2 grid rows), `ContainedList`, `StructuredList`, `StructuredTable` |
| Cards | `Card`, `CardHeader`, `DashboardCard`, `PostureScoreCard`, `FixCard`, `FixGrid`, `StatStrip`, `RingSummaryCard`, `Mascot`, `SeverityPill` |
| Charts | `DonutBreakdownCard`, `PeriodSwitcher`, `LegendRows`, `SegmentedDonut`, `ScoreDonut`, `ChartLegend`, `TrendChart`, `SeverityRows`, `StackBar`, `TrendBars`, `Sparkline`, `SeverityStack`, `ChartCard` |
| Layout | `DashboardLayout`, `PageHeader`, `NotificationsPanel` |
| Pages | `DashboardApp` (the whole dashboard), `OverviewPage`, `FindingsPage`, `IdentitiesPage`, `ScansPage`, `BulletinsPage`, `PortfolioPage`, `ClientsPage`, `MembersPage`, `SettingsPage`, `ConnectAccountPage`, `sampleData` |

## Accessibility

- Keyboard: roving focus in tabs and switchers; arrows, Home, End and type-ahead in menus and listboxes; arrows and PageUp / PageDown in the calendar; Escape closes every overlay and returns focus to its opener.
- Dialogs trap focus, lock scroll and use `aria-modal`. Danger dialogs use `role="alertdialog"`.
- Fields wire up `aria-invalid` and `aria-describedby` to their helper or error text. Icon-only buttons require a `label`.
- Charts take a `label` (or derive one) so screen readers get the numbers.

## Keeping in sync with the design system

```bash
npm run generate    # rebuilds src/styles/*.css, src/tokens/generated.ts, src/icons/paths.ts,
                    # src/patterns/navGlyphs.ts and src/assets/ from ../ds and ../assets
npm run build       # generate + typecheck + library build + .d.ts
npm run build:showcase   # writes ../react-showcase
```

Do not edit the generated files by hand. Change the design system in `../ds`, then regenerate.

## Known gaps

- **Sample data:** pages ship with sample data (`sampleData`). Connect them to the real API.
- **Not ported:** the Help guide tour, Avistar Buddy chat, report previews and the 3D orb. Their CSS is included.
- **Native select:** `Select` uses the browser's list. Use `Dropdown` for the styled one.
- **Posture rating:** derived from the documented thresholds (0–64 poor, 65–79 fair, 80+ good). Pass `rating` to override.
- **Date picker** picks single dates. `Calendar` can highlight a range with `rangeEnd`.
