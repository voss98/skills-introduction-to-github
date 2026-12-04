# Herb n' Spice Sandwich Co. · scroll-craft rebuild

A motion recreation of [herbsnspicehornell.com](https://herbsnspicehornell.com/#menu), built with the
scroll-craft skill. All copy, menu items, prices, address and contact details come from the live site.
The page loads the original site's own photos (and the three Unsplash photos it already uses) directly
from their URLs, so it needs an internet connection to show images.

## Run it

```bash
cd scrollcraft/builds/herb-n-spice
python3 -m http.server 4500    # or any static server
# open http://localhost:4500
```

## What moves

| Section | Motion |
|---|---|
| Hero | Short pin; swoosh panel, photo card, herb sprigs and seeds move at different rates; card straightens; label slides in |
| Taste the Difference | Photo wipes open from the bottom |
| **Sandwiches (signature)** | A sticky board builds the sandwich you are reading, one ingredient per bit of scroll, from the real ingredient list. Scroll back and it comes apart. Tap a name to jump to it |
| Breakfast & more | Menu boards travel sideways as you scroll down, settling in sequence |
| Gallery | Three photo columns drift at different depths; click a photo to enlarge |
| About | Photo wipes in from the side; the "20 years" figure counts up |
| Order / Visit | Fades in and holds: Order Online, address, phone, email, Facebook, map |

Reduced-motion users get the same content with no position changes: the hero stops pinning and the
menu boards become a normal wrapping grid.

Files: `index.html` (page + bespoke JS), `scrollcraft.js` / `scrollcraft.css` (the skill's engine,
unmodified), `BRIEF.md` (brief, feeling curve, score).

## Concept version (`concept/`)

A labelled copy for sharing as a hosted page: a permanent "Concept redesign, not the official website"
banner, Order Online buttons that don't link anywhere, plain-text contact details, and no embedded map.
It also differs in layout: the hero is still, and the menu is a deli-style letter board with no motion,
where every item opens to show a picture, its ingredients and likely allergens (inferred from the
listed ingredients, with a note to ask staff).
It expects the photos in `concept/assets/` (logo, hero, coffee, order, about, g1 to g6 as .jpg). Those
are copies of the restaurant's photos, so they are not committed to this public repository.
