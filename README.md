# SpendWise Budget Tracker

A polished, responsive budget tracker built with semantic HTML, custom CSS, Bootstrap 5.3, and native ES Modules. Users can add expenses, see them rendered dynamically in the table, and watch the total update immediately without a page refresh.

Live project: https://simaloikett-maker.github.io/expense-tracker-/

What's in this repo
index.html — dashboard markup and the application event handler
budget.js — exported `calculateTotal()` and `renderExpenses()` module functions
style.css — custom layout, theme, typography, responsiveness, and interactions
How the layout is built
1. Overall page layout — CSS Grid

The .dashboard container uses display: grid with named grid areas:

css
grid-template-columns: var(--sidebar-width) 1fr;
grid-template-rows: auto 1fr;
grid-template-areas:
  "sidebar header"
  "sidebar main";

This creates a classic dashboard skeleton: a fixed-width sidebar running down the full height of the page, a header across the top of the content area, and a main content region below it. No absolute positioning is used anywhere in the layout.

2. Sidebar / Navigation

The sidebar (.sidebar) is a flex column (display: flex; flex-direction: column) containing:

A brand mark/logo at the top
A nav of six links (Dashboard, Transactions, Categories, Budgets, Reports, Settings), each itself a flex row pairing an icon with a label
A footer showing the signed-in user

Flexbox handles the vertical stacking of these three sections and the horizontal alignment of the icon + text inside each nav link.

3. Header

The .header is a flex row (justify-content: space-between) splitting a greeting/ subtitle on the left from a "total spent" stat and a user avatar on the right — everything vertically centered with align-items: center.

4. Category cards

.card-grid uses CSS Grid (repeat(auto-fit, minmax(220px, 1fr))) so the six cards (Food, Transport, Rent, Entertainment, Savings, Utilities) reflow automatically as the viewport shrinks, without a hardcoded column count. Each individual .dash-card is a flex column internally, arranging its icon/tag row, dollar amount, meta text, and a progress bar in a clean vertical stack.

5. Theme via CSS custom properties

All colors, fonts, spacing, and radii are defined once on :root and reused everywhere, so the whole palette can be changed by editing a handful of variables:

css
--color-brand: #2f6f4e;       /* primary brand green */
--color-accent: #e8a33d;      /* amber accent */
--color-surface: #ffffff;     /* card/header background */
--color-bg: #f4f5f7;          /* page background */
--color-text-primary: #1f2a44;
--color-text-secondary: #6b7280;

Typography pairs Poppins (headings, nav labels, stat values — loaded from Google Fonts) with Inter (body copy) for a clear visual hierarchy.

6. Responsive behavior

A single media query at 768px collapses the layout for mobile:

The grid drops from two columns to one, stacking sidebar → header → main
The sidebar switches from a vertical flex column to a horizontal, scrollable flex row (icon-only nav), and its footer is hidden to save space
The header stacks its two halves instead of sitting side by side
The card grid becomes a single column

This was verified using Chrome DevTools' Device Toolbar at common mobile widths (375px, 414px) as well as at exactly 768px and just above it.

7. Micro-interactions

Each .dash-card has tabindex="0" so it's keyboard-focusable, and gets:

A :hover state that lifts the card (translateY(-4px)) and deepens its shadow
A :focus-visible state that applies the same lift plus a visible focus ring in the brand color, so keyboard users get the same feedback as mouse users
## Completed Feature Set

- Native ES Module imports and exports in `budget.js`
- Dynamic expense rendering with DOM-safe `textContent` updates
- Total calculation using `reduce()` and two-decimal currency formatting
- Bootstrap CDN grid, form controls, responsive table wrapper, and button utility classes
- Custom SpendWise visual system preserved around Bootstrap's utility layer
- Keyboard focus states and responsive layouts for desktop, tablet, and mobile

## Run Locally

Because browsers restrict ES Module imports from `file://` URLs, serve the folder with any static server, for example:

```bash
python -m http.server 8000
```

Open http://localhost:8000. GitHub Pages serves the same static files automatically.

## Publish

```bash
git add index.html budget.js style.css README.md
git commit -m "Modularize and polish budget tracker"
git push origin main
```

GitHub Pages should be configured in repository Settings > Pages with the `main` branch and root folder as the source.
