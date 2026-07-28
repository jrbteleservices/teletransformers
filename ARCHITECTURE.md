# Architecture Overview

- Next.js App Router (app/) with a root layout
- components/ — UI primitives and layout components
- constants/ — tokens and site-wide config
- data/ — content placeholders
- styles/ — global CSS variables and helpers
- public/ — static assets (fonts, images, models)

Design tokens live in constants/theme.ts. Use those tokens in components; avoid hardcoded values.
