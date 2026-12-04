# Herb n' Spice Sandwich Co.: scroll-craft rebuild

**Self-authored under explicit creative delegation.** The request was: "recreate the
website [herbsnspicehornell.com] and use the following skills to add motion
animation and add references from the website. Use skills like scroll craft and
reference the images from the site." Everything below that is not quoted is an
authored decision, made to fit that request.

Source of truth for content: the live site, scraped 2026-12-04. Every menu item,
price, ingredient, the About copy, the address, phone, email and the Facebook link
come from it verbatim. No figures, hours or claims were invented.

## The eight topics

1. **Vibe.** Authored: *fresh, herby, small-town warm, hand-made.* References: a
   deli chalkboard; a seed-packet label; the shop's own round logo with its herb
   wreath.
2. **Journey (user's words: "recreate the website").** The original's order is
   kept: hero, "Taste the Difference Fresh Makes", "Order Your Favorites Now",
   the menu, the gallery, About Us, Visit Us. The order section moves to the close
   so the page ends on the one action.
3. **Energy curve.** Calm open, quiet second beat, the loudest moment in the
   sandwich menu, then a gentle slide down to warmth and a settled close.
4. **Feeling, and the one moment.** See the feeling curve and peak below.
5. **The thing no other site does.** Authored: *the menu builds the sandwich.*
6. **Distance from premium-minimal.** Authored: playful-editorial. The brand is a
   sandwich shop with a hand-drawn logo, not a luxury house.
7. **One world or distinct scenes?** Distinct scenes. It is a shop's page, not a
   journey through a place.
8. **Assets.** The site's own photography: the logo, the hero sandwich, six
   gallery photos (rolls, bread, blueberry muffins, glazed pastries, soup, the
   sandwich), plus the three Unsplash photos the live site already uses (coffee
   flat-lay, the deconstructed sandwich, the About sandwich). No generated media.
   The page loads the images from their original URLs.

## Grammar

**Gallery / catalog**, adapted. A menu is a range, and the visitor's real question
is "what can I get". The nav is an index of the menu that jumps. Labels are facts
(ingredients, prices), never pitch. The original's hero line is kept because this
is a recreation of their page, but it sits beside the object, not over it.

## Signature move

**The sandwich builder.** As you read down the sandwich list, the sandwich you are
reading is built on a board beside it: bottom bread, then each real ingredient from
that item's description, one layer per notch of scroll, then the top bread lands.
Scroll back and it comes apart. Tap any sandwich to jump to it. The ingredient
ledger beside the stack lights each ingredient as its layer lands.

## Feeling curve

```
1  Appetite     the house sandwich in a card, herbs drifting past it in front, a swoosh drawing behind
2  Calm         a slow wipe opens on herbs and coffee, one short paragraph, lots of air
3  Delight      (PEAK) reading the menu builds each sandwich, layer by layer, on a dark board
4  Curiosity    breakfast, kids, sides and sweets slide sideways like a chalkboard being walked
5  Warmth       their own bread, muffins, pastries and soup, drifting at slightly different rates
6  Trust        Ryan & Krissy, twenty-plus years in Hornell, a sandwich revealed beside them
7  Resolve      one plate: order online, the address, the phone, a map. It holds.
```

**Peak:** act 3. "You scroll the sandwich menu and it literally stacks the sandwich
for you, every ingredient, and takes it apart when you scroll back." It gets the
largest span on the page (about 4 viewport-heights on desktop) and the only dark
ground. Act 2 before it is the quietest act.

**Tell-someone sentence:** "It's the site where the menu builds your sandwich while
you read it."

**Authored silence:** the air around the act-2 paragraph is intentional, not dead
scroll.

## Score

| Beat | Device | Why this one |
|---|---|---|
| 1 Appetite | `pin` (short, 1.5) + layered parallax planes driven from `--sc-p` | Depth from three planes: swoosh panel, photo card, herb foreground |
| 2 Calm | `reveal` (up wipe) in a flow section | A wipe opens a still picture slowly; nothing else moves |
| 3 Delight | sticky board + bespoke scroll-scrubbed builder | The signature move; the menu itself drives it |
| 4 Curiosity | `pan` | Lateral travel reads as range: four more boards of the menu |
| 5 Warmth | `parallax` columns + `in` + tilt | Photos at three depths, click to enlarge |
| 6 Trust | `reveal` (left wipe) + `count` (the real "20" years) | The wipe turns the copy into a face of the place |
| 7 Resolve | `flow` + `in`, closes on a held plate | Ends on the action, address, phone, map |

Families used: pin, reveal, bespoke sticky, pan, parallax, count, in, pointer tilt.
No family twice in a row.
