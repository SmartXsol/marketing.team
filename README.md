# Smart Solutions – agency website

One-page bilingual (English / Ukrainian) marketing site, agency name "Smart Solutions". Plain HTML, CSS and a little JavaScript, no build step.

## Files
- `index.html` – the whole site (styles and script are inline)

## Languages
English is the default text in the HTML. Each translatable element has a `data-uk` attribute with the Ukrainian text; the EN / УКР switcher swaps them. The choice is remembered in the browser, and Ukrainian browsers open the Ukrainian version first. To change a Ukrainian phrase, edit its `data-uk` value.

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server 8000` in this folder and visit http://localhost:8000.

## Before going live for clients
- Booking: in the `#booking` block of `index.html`, put your Google Calendar appointment schedule link in `data-booking` and the company address in `data-email` (now smartsolutions.admin.info@gmail.com). With a full appointment link (`.../calendar/appointments/schedules/...`) the calendar shows right on the page; a short `calendar.app.google` link opens in a new tab. Until then the button falls back to e-mail.
- Replace the agency name "Smart Solutions" in `index.html` (title, logo, footer).
- Replace the sample numbers in the pipeline card with real figures, or remove the card.

## Publish
GitHub Pages: Settings → Pages → Deploy from a branch → `main` / root.

## Structure
Top menu: About us, What we build, Packages, Services, Concept, Contact. Packages are grouped by market in tabs (Agro holdings – Ukraine, Real estate – UAE, Business – Europe); each tab shows the two packages (Marketing; Marketing + automation + CRM) written for that market.

The Agro tab also contains a nine-stage season cycle graphic (planning, purchasing, soil, sowing, growing, yield monitoring, harvest, storage and sales, next-season preparation) plus carryover stock. Stage texts are `data-uk` / English pairs inside `.cycle`.

Each market tab has a "How it looks in practice" block: an illustrative CRM screen and an automation flow with sample data (not real client screenshots). Replace them with real screenshots once projects exist.

## Photos
The Agro tab has a row of five photos in `images/` (field, tractor, combine, storage, logistics), resized to 1000 px wide. To swap one, replace the file with the same name. Use only photos you own or have a licence for, and keep the licence/source of each photo on record. Note that some photos show manufacturer branding on machinery.

## Sample scenarios
The Europe tab has four sample scenarios (café, clinic, shop, salon) labelled "Sample scenario". They are not real client case studies; replace them with real cases (with the client's permission) once they exist.

## Agro sample CRM
The Agro tab contains an interactive sample CRM with six sections and a working margin calculator (all numbers are sample data, not a real product screenshot).

## Flip cards
Each agro photo is a flip card: clicking it shows the matching sample CRM screen on the back, with a link that opens the same section in the CRM demo below.

## Positioning
Smart Solutions is presented as a company that builds growth systems: marketing plus the websites, CRM, automation and integrations behind it. The "What we build" section (menu link) lists the four pillars.

## Real estate (UAE) tab
Opens with a photo band (Dubai skyline at sunset) behind the intro text. Under it, three segments with photos: brokers and agencies, developers (off-plan launches), independent agents.

## Single services
Below the market tabs, "Or pick a single service" lists the four parts of the Marketing package sold on their own: content plan, video scripts, Meta Ads, Google Ads.

## Reviews
The reviews section and its menu link carry the `hidden` attribute, because the three reviews are sample text. Add real client reviews, remove the "Sample" tags, then delete both `hidden` attributes.

## Unsplash photos
These photos load straight from images.unsplash.com (Unsplash License: free for commercial use, no permission needed; credit is optional but given in the footer). They do not show in sandboxed previews that block outside images.

| Where | Photo | Photographer |
|---|---|---|
| Hero background, Concept background | https://unsplash.com/photos/burj-khalifa-and-highway-in-dubai-Fr6zexbmjmc | David Rodrigo |
| About card: UAE | https://unsplash.com/photos/city-skyline-near-body-of-water-during-daytime-v4pFJo-69y0 | Vitaliy Barakovskiy |
| About card: Europe, Europe tab band | https://unsplash.com/photos/people-walking-on-a-european-city-street-with-ornate-buildings-L_oLVC6-IFY | Mathis Mauprivez |
| What we build | https://unsplash.com/photos/a-group-of-people-working-on-laptops-in-an-office-6QNipEp6v_4 | Flipsnack |
| UAE tab band | https://unsplash.com/photos/dubai-skyline-silhouette-with-burj-khalifa-at-sunset-Il8XxCdrikE | August Togbor |
| UAE: brokers | https://unsplash.com/photos/white-bed-near-glass-sliding-door-fBdlytm6Hp8 | Marvin Meyer |
| UAE: developers | https://unsplash.com/photos/a-sunset-silhouettes-a-construction-crane-and-building-LF-JL8wA2DY | Peter Burdon |
| UAE: independent agents | https://unsplash.com/photos/white-and-grey-concrete-building-near-swimming-pool-under-clear-sky-during-daytime-2d4lAQAlbDA | Frames For Your Heart |
| Europe: café | https://unsplash.com/photos/cozy-cafe-interior-bathed-in-warm-sunlight-kV6finvoSd0 | Henry Williams |
| Europe: clinic | https://unsplash.com/photos/a-dental-room-with-a-desk-and-chairs-Fdku_oMrDvk | Kari Bjorn Photography |
| Europe: shop | https://unsplash.com/photos/clothing-boutique-interior-with-hanging-racks-qnKhZJPKFD8 | Clark Street Mercantile |
| Europe: salon | https://unsplash.com/photos/a-modern-hair-salon-interior-with-stylish-chairs-and-mirrors-_Fy7Kq0w6OI | Barney Goodman |

The Vienna street photo shows some shop signs of well-known brands in the distance; swap it if that matters.
