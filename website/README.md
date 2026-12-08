# Ridgeline Chiropractic & Wellness website

A static, dependency-free website for a **fictional** chiropractic practice. Every name, address, phone number (555-01xx) and review is a placeholder. The reviews are labelled as samples on the page.

## Design

- **Palette:** hemlock `#16322a`, birch `#eef0ea`, lake `#3d6b7d` and goldenrod `#e0a52b`. Goldenrod is only used for actions and "you are here".
- **Type:** one family, [Archivo](https://fonts.google.com/specimen/Archivo). Headlines use its expanded width at heavy weights; body text is normal width.
- **Signature element:** on wide screens, the homepage has a vertebrae-shaped section index on the left edge. It fills in as you scroll.
- **First-visit timeline:** each step's bar is sized by its minutes (10, 15, 20, 10).

## Pages

| File | Contents |
| --- | --- |
| `index.html` | Hero and panorama with a live "Today at Ridgeline" card, first-visit timeline, services, doctor, reviews, journal and offices |
| `about.html` | Doctor's story, career timeline, training |
| `services.html` | Six services with anchors (`#adjustments`, `#massage`, `#cupping`, `#pediatric`, `#prenatal`, `#back-pain`) |
| `conditions.html` | Conditions treated, plus an FAQ |
| `locations.html` | Both offices with maps, hours, parking and directions |
| `journal.html` | Article index |
| `journal-*.html` | Three articles: hips and back pain, sciatica vs. muscle strain, infant head tilt |
| `book.html` | Appointment request form, saved to Supabase |

## Booking requests (Supabase)

The form on `book.html` saves each request to the **`booking_requests`** table in the Supabase project **ridgeline-booking** (`fbysnoenpekivaortxmk`, us-east-1).

- **Reading requests:** open the Supabase dashboard, then Table Editor, then `booking_requests`. Update the `status` column as you go (`new`, `contacted`, `booked`, `closed`).
- **Security:**
  - The key in `assets/js/main.js` is the project's *publishable* key. It can only **insert** these form fields.
  - Row level security is on, and visitors cannot read, update or delete rows.
  - Database checks limit field lengths and the allowed values for office, visit type and preferred time.
  - A hidden "leave this empty" field silently drops simple bots.
- **Privacy:** the form asks for contact details and a short reason only. It tells patients to keep medical history for the visit. For a real practice, check HIPAA obligations before collecting health details online. A Supabase BAA is only available on paid plans.
- **Notifications:** nothing emails you when a request arrives yet. To add that, create a Supabase Database Webhook or Edge Function on insert that sends an email through a provider such as Resend.
- **Other setups:** to use another backend, change `SUPABASE_URL` and `SUPABASE_KEY`, or the `fetch` call, at the top of `assets/js/main.js`.

## Photos

The pages expect these files in `assets/img/photos/`:

| File | Used for | Source size |
| --- | --- | --- |
| `hero.jpg` | Homepage panorama | 1536 × 864 |
| `doctor.jpg` | Doctor portrait | 1024 × 1280 |
| `assessment.jpg` | Services, sciatica article | 1536 × 1024 |
| `massage.jpg` | Massage service | 1536 × 1024 |
| `pediatric.jpg` | Pediatric service, head-tilt article | 1536 × 1024 |
| `office.jpg` | Alder Creek office | 1536 × 1024 |
| `stretch.jpg` | Hips article | 1536 × 1024 |

The photos are AI-generated and come from the Figma file "Ridgeline website photos". **If a photo file is missing, its frame shows the ridgeline illustration (`assets/img/hero.svg`) instead,** so the site never shows a broken image.

## Live hours

Office hours live in each table row (`data-hours="08:30-12:00,14:30-18:00"`) and in each status badge (`data-week`). The page shows today's row and messages like "Open until 6pm" or "Opens tomorrow at 9am", in Eastern Time.

## Run locally

```bash
cd website
python3 -m http.server 8000
# open http://localhost:8000
```

It works on any static host: GitHub Pages, Netlify, Cloudflare Pages or S3.

Launch copy for email and social media is in `../marketing/launch-kit.md`.
