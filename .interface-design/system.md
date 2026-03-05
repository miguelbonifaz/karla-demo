# Interface Design System

## Fonts

- Display: `Cormorant Garamond`, Georgia, serif — headings, scores, large type
- Body: `Inter`, system-ui, sans-serif — body text, buttons, UI
- Mono: `DM Mono`, monospace — labels, tags, metadata, phonetics

## Color Tokens

All colors use CSS custom properties. Two themes: dark (default) and light.

```css
/* Backgrounds */
--bg           /* page background */
--surface      /* card/panel background */
--surface2     /* slightly elevated surface */
--hover-bg     /* hover state background */
--warm-bg      /* accent-tinted surface (feedback, flip back) */

/* Text */
--ink          /* primary text */
--muted        /* secondary text */
--faint        /* tertiary / placeholder / disabled */

/* Accent */
--accent       /* primary accent (terracotta/coral) */
--accent-l     /* light accent (borders, hover borders) */

/* Borders */
--border       /* single border color */

/* States */
--success-bg / --success-clr
--error-bg   / --error-clr
```

## Depth

Borders only. No box-shadows.

- Default surface: `border: 1px solid var(--border)`
- Hover: change `background` to `--hover-bg` + `border-color` to `--accent-l`
- Active/selected: `background: --warm-bg` + `border-color: --accent-l`
- Never use `box-shadow`

## Spacing Scale

Base 4px. Common values in use:

```
4, 6, 8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 36, 48, 64
```

Most common gaps: `8` (tight lists), `12` (inline groups), `16` (sections), `20–28` (major sections)

## Border Radius

- `4px` — tags, badges, small pill elements, scrollbar thumb
- `8px` — all cards, panels, buttons, inputs, tabs (dominant)

## Page Layout

```css
max-width: 820px;
margin: 0 auto;
padding: 64px 32px 80px;   /* dashboard */
padding: 48px 32px 80px;   /* exercise view */

/* mobile (max-width: 560px) */
padding: 40px 20px 60px;
```

## Typography Scale

| Role | Size | Weight | Notes |
|------|------|--------|-------|
| Hero heading | `clamp(2.8rem, 6vw, 4rem)` | 300 | font-display, line-height 1.1 |
| Section heading | `clamp(2.2rem, 5vw, 3rem)` | 400 | font-display |
| Card title | `1.9rem` | 400 | font-display |
| Score / large display | `2.2rem–5rem` | 300–400 | font-display |
| Body | `0.9–0.92rem` | 400 | line-height 1.7–1.75 |
| Secondary body | `0.85rem` | 300–400 | color: --muted |
| Microtype label | `0.68rem` | 500 | mono, uppercase, ls 0.12–0.14em |
| Tag / badge | `0.65–0.72rem` | 400–500 | mono, uppercase, ls 0.06–0.14em |

## Microtype Label Pattern

Recurring uppercase label used for section headers, metadata, tags:

```css
font-size: 0.68rem;
font-weight: 500;
letter-spacing: 0.14em;
text-transform: uppercase;
font-family: var(--font-mono);
color: var(--accent); /* or --muted or --faint depending on prominence */
```

## Card Pattern

```css
background: var(--surface);
border: 1px solid var(--border);
border-radius: 8px;
padding: 28px 32px;  /* large card */
padding: 24px;       /* compact card */
```

Hover (interactive cards):
```css
background: var(--hover-bg);
border-color: var(--accent-l);
transform: translateY(-2px);
```

## Button Patterns

**Primary:**
```css
padding: 10px 28px;
background: var(--accent);
color: #fff;
border: none;
border-radius: 8px;
font-size: 0.82rem;
font-weight: 500;
letter-spacing: 0.04em;
```

**Secondary / Ghost:**
```css
padding: 9px 22px;
background: transparent;
color: var(--ink);
border: 1px solid var(--border);
border-radius: 8px;
font-size: 0.82rem;
font-weight: 400;
letter-spacing: 0.04em;
```

Hover: `border-color: var(--accent-l); background: var(--hover-bg)`

**Action pair (full-width, flex):**
```css
flex: 1;
padding: 12px;
border-radius: 8px;
font-size: 0.85rem;
font-weight: 500;
```

## Input / Textarea Pattern

```css
padding: 18px 20px;
background: var(--surface);
border: 1px solid var(--border);
border-radius: 8px;
font-family: var(--font-body);
font-size: 0.92rem;
line-height: 1.7;
color: var(--ink);
outline: none;
```
Focus: `border-color: var(--accent-l)`

## Tag / Badge Pattern

```css
font-size: 0.65–0.72rem;
font-weight: 400–500;
letter-spacing: 0.06–0.14em;
text-transform: uppercase;
padding: 2px 8px;  /* or 3px 8px */
border: 1px solid var(--accent-l);
border-radius: 4px;
color: var(--accent);
font-family: var(--font-mono);
```

## Animations

```css
/* Entry animation — used on cards and exercise sections */
animation: fadeUp 0.45–0.5s cubic-bezier(0.22, 1, 0.36, 1) both;

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* Transitions */
transition: background 0.2s ease, border-color 0.2s ease;
transition: color 0.2s;
transition: opacity 0.2s;
```

## Stagger cards by index (inline style):
```jsx
style={{ animationDelay: `${index * 0.07}s` }}
```

## Grid

```css
/* Dashboard card grid */
display: grid;
grid-template-columns: 1fr 1fr;
gap: 16px;

/* mobile */
grid-template-columns: 1fr;
```
