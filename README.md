# LDM Design System

The design system for **Logo Design Masters** — the brand tokens and components behind [logodesignmasters.com](https://logodesignmasters.com), extracted from the live site and rebuilt as a reusable system.

Where [Aurora](https://github.com/alex2830/mini-design-system-Public) is a compact starter, LDM is a full brand system: 22 component patterns, a pricing engine, and the studio's real packages as living components.

**Live showcase:** https://alex2830.github.io/ldm-design-system/examples/

## The brand, sampled — not invented

Core colors were sampled pixel-by-pixel from the production website:

| Token | Value | Source |
|---|---|---|
| Brand 600 (primary) | `#2B7FEC` | Hero call-to-action button |
| Accent 500 | `#13B8F2` | Package "Pay" buttons |
| Mark | `#1CACDE` | The diamond logo itself |
| Ink | `#23262B` | Headline text |
| Slate | `#333A4D` | Hero overlay / dark sections |

Type: **Poppins** for display (the site's heavy geometric voice), **Roboto** for body text.

## What's inside

- `tokens/` — design tokens as CSS custom properties and JSON (color, type scale, spacing, radii, shadows)
- `components/` — 22 patterns in pure CSS: buttons (5 variants), nav, hero, service tabs, **pricing cards** (the signature component, with the featured "Most popular" treatment), cards, logo grid, forms (fields, checkbox, switch), badges, alerts, toast, tables, accordion, breadcrumbs, pagination, process steps, testimonial, modal, footer
- `react/` — React versions of the interactive core: Button, Nav, Tabs, PricingCard, Field, Accordion, Modal, Toast, Steps
- `examples/` — a one-page showcase that rebuilds the LDM homepage patterns (hero, services tabs with the real $200 / $550 / $950 packages, work grid, order process, FAQ) entirely from system components
- `ldm.css` — the bundle: tokens + components in one file

## Use it

```html
<link rel="stylesheet" href="ldm.css">
<button class="btn btn--accent">Pay</button>
```

Every component consumes tokens only — retheme by editing `tokens/tokens.css`, and the whole system follows.

## Principles

1. **Sampled, not styled-from-memory.** Brand values come from the shipped site.
2. **The pricing card is a component, not a page.** Packages change; the pattern shouldn't have to.
3. **States are part of the design.** Hover, focus, disabled, error — documented per component, inherited by every page.

© 2026 Alex Camarena Burdier. All rights reserved — see LICENSE.
