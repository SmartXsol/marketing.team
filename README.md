# Smart Solutions – agency website

One-page bilingual (English / Ukrainian) marketing site, agency name "Smart Solutions". Plain HTML, CSS and a little JavaScript, no build step.

## Files
- `index.html` – the whole site (styles and script are inline)

## Languages
English is the default text in the HTML. Each translatable element has a `data-uk` attribute with the Ukrainian text; the EN / УКР switcher swaps them. The choice is remembered in the browser, and Ukrainian browsers open the Ukrainian version first. To change a Ukrainian phrase, edit its `data-uk` value.

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server 8000` in this folder and visit http://localhost:8000.

## Before going live for clients
- Replace `hello@example.com` in the "Book a call" button with your Google Calendar booking link (Google Meet) or real e-mail.
- Replace the agency name "Smart Solutions" in `index.html` (title, logo, footer).
- Replace the sample numbers in the pipeline card with real figures, or remove the card.

## Publish
GitHub Pages: Settings → Pages → Deploy from a branch → `main` / root.

## Structure
Top menu: About us, Packages, Concept, Contact. Packages are grouped by market in tabs (Agro holdings – Ukraine, Real estate – UAE, Business – Europe); each tab shows the two packages (Marketing; Marketing + automation + CRM) written for that market.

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
