# Smart Solutions – website

Three-language (English / Ukrainian / Russian) static site, no build step. Live on GitHub Pages from `main` (Settings → Pages → Deploy from a branch → `main` / root): https://smartxsol.github.io/marketing.team/

## Files
- `index.html` – home page (editorial layout from the Dec 2026 design brief)
- `assets/site.css` – design system: warm neutral ground, ink, one amber accent (`--acc`), Manrope (display) + Inter (body) from Google Fonts
- `assets/site.js` – language switch, reveals, counters, parallax, magnetic buttons, services hover, testimonial fader, mobile sticky button, booking
- `markets/index.html` – full packages by market (agro / UAE / Europe) with the sample CRM demo, flip photos and sample scenarios. `markets/#agro`, `#uae`, `#eu` open a tab directly.
- `insights/<slug>/index.html` – four original articles (clean URLs)
- `sitemap.xml`, `robots.txt` – for search engines
- `images/` – agro photos (own/licensed)

## Languages
English is in the HTML; each translatable element carries its Ukrainian text in `data-uk` and its Russian text in `data-ru`. The EN / УКР / РУС switch swaps them and remembers the choice. A link with `?lang=uk` or `?lang=ru` opens that language directly (used by the hreflang tags); otherwise Ukrainian and Russian browsers open in their language.

## Placeholder sections (real content needed)
These sections are built and ready, but hidden on the live site because they need real material: client logos and real result metrics (in the dark "At a glance" band), Selected work, the featured case study, Team and Experience facts in About, and testimonials. They carry `data-ph`.
- `<html data-placeholders="hide">` (default) hides them; set it to `show` to see the layout.
- Once real content is in, remove `data-ph` from that section.
- Work and case study use striped "Real project photo" frames: replace each with a real project photo (`<img ... alt="...">`).
- Testimonials must be real client reviews (name, role, company; optional portrait), used with the client's permission.
When placeholders are hidden, the hero's "Explore our work" link points to Services.

## Booking
In the `#booking` block of `index.html`: `data-booking` = your Google Calendar appointment schedule link (Google Calendar → Create → Appointment schedule → Google Meet on → Share → booking page link). A full `.../calendar/appointments/schedules/...` link shows the calendar on the page; a short `calendar.app.google` link opens in a new tab. Now set to https://calendar.app.google/jFZhip8KimbHPhuC7 (opens in a new tab). Without a link, "Start a conversation" opens an e-mail to `data-email` (smartsolutions.admin.info@gmail.com).

## Social links
Add them in the footer of `index.html` where the `SOCIAL LINKS` comment is.

## Photos
Except `images/`, photos load from images.unsplash.com under the Unsplash License (free for commercial use; credit given in the footer). They don't show in sandboxed previews that block outside images.

| Where | Photo | Photographer |
|---|---|---|
| Hero, OG image | https://unsplash.com/photos/burj-khalifa-and-highway-in-dubai-Fr6zexbmjmc | David Rodrigo |
| Services: brand strategy; Insights: branding | https://unsplash.com/photos/minimalist-desk-with-notebook-pencil-candle-and-gold-binder-clips-mSGWiPKmusQ | Aliona Zahrai |
| Services: creative direction | https://unsplash.com/photos/a-modern-hair-salon-interior-with-stylish-chairs-and-mirrors-_Fy7Kq0w6OI | Barney Goodman |
| Services: performance marketing | https://unsplash.com/photos/dubai-skyline-silhouette-with-burj-khalifa-at-sunset-Il8XxCdrikE | August Togbor |
| Services: web; Insights: technology | https://unsplash.com/photos/laptop-coffee-notebook-pencil-and-clips-on-a-white-desk-AzsB5a-5340 | Aliona Zahrai |
| Services: SEO; Markets: Europe; Insights: growth | https://unsplash.com/photos/people-walking-on-a-european-city-street-with-ornate-buildings-L_oLVC6-IFY | Mathis Mauprivez |
| Services: social media | https://unsplash.com/photos/white-bed-near-glass-sliding-door-fBdlytm6Hp8 | Marvin Meyer |
| Services: conversion | https://unsplash.com/photos/clothing-boutique-interior-with-hanging-racks-qnKhZJPKFD8 | Clark Street Mercantile |
| Services: CRM; About | https://unsplash.com/photos/a-group-of-people-working-on-laptops-in-an-office-6QNipEp6v_4 | Flipsnack |
| Markets: UAE | https://unsplash.com/photos/white-and-grey-concrete-building-near-swimming-pool-under-clear-sky-during-daytime-2d4lAQAlbDA | Frames For Your Heart |
| Insights: marketing | https://unsplash.com/photos/a-sunset-silhouettes-a-construction-crane-and-building-LF-JL8wA2DY | Peter Burdon |

The markets page also uses photos listed in its own markup (Dubai Marina by Vitaliy Barakovskiy, café by Henry Williams, clinic by Kari Bjorn Photography, and the ones above).
