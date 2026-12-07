# Ridgeline Chiropractic & Wellness: website template

A static, dependency-free website for a chiropractic practice. Its layout and style are modelled on an editorial chiropractic site: cream paper, serif display type, mono labels and hairline rules.

**Ridgeline, Dr. Elena Marsh, the addresses, the phone numbers (555-01xx) and the reviews are all placeholders.** Replace them with your practice's real details before you publish.

## Pages

| File | Contents |
| --- | --- |
| `index.html` | Hero, credentials strip, 4-step method, services list, meet-the-doctor, review carousel, both offices with live hours |
| `about.html` | Doctor's story, timeline, certifications |
| `services.html` | Six services, each with an anchor (`#adjustments`, `#massage`, …) and quick facts |
| `conditions.html` | Conditions treated, plus an FAQ |
| `locations.html` | Both offices with a map illustration, directions link and hours |
| `contact.html` | Contact details and an appointment request form (`#book`) |

## Features

- Responsive from 360px phones to wide desktop, with a mobile menu
- **Live office hours**: highlights today's row and shows *Open now / Closed now* in Eastern Time. Hours come from each `<tr data-hours="08:30-12:00,14:30-18:00">`.
- Review carousel with keyboard-accessible arrows and dots, auto-advance (paused on hover and focus) and reduced-motion support
- The contact form opens the visitor's email app pre-filled. It needs no backend. To use a form service such as Formspree or Netlify Forms, replace the submit handler in `assets/js/main.js`.
- Scroll reveals that never hide content when JavaScript is off

## Customising

- **Colors and fonts**: CSS variables at the top of `assets/css/styles.css`
- **Booking link**: every "Book" button points to `contact.html#book`. Search for it and replace it with your online booking URL (Setmore, Jane, ChiroTouch and so on) if you have one.
- **Images**: `assets/img/hero.svg` and `assets/img/care.svg` are illustrated placeholders. Swap in real photos with the same `<img>` tags (recommended ratios are 6:7 for the hero and 4:5 for the doctor photo).
- **Maps**: the location maps are stylised illustrations. Replace them with a Google Maps embed `<iframe>` if you prefer.

## Run locally

```bash
cd website
python3 -m http.server 8000
# open http://localhost:8000
```

Any static host works: GitHub Pages, Netlify, Cloudflare Pages or S3.
