# TSX for every documented item

`avistar-components.tsx` holds every example on the design system site (components, patterns, cards, states, page captures and reports) as a typed React component, 598 in total. The markup and `av-*` classes are unchanged, so each one renders exactly like the docs once `tokens.css` and `components.css` are loaded (download both from the site sidebar). Image paths point to `/assets`; copy that folder to your public directory.

On the site, every example has a **TSX / HTML** switch next to **Hide code**; **Copy code** copies the format shown. The sidebar's **components.tsx** download builds this same file.

Regenerate after the design system changes: open the site and download **components.tsx** (it is built from `ds/av-tsx.js`).

For interactive, typed components with props (state, keyboard, theming), use the library in `../react`.
