# AUTOMO BY ANNEWETEY — Website editing guide

This is a static website. No frameworks, build commands, APIs, subscriptions or database are required.

## Preview or upload
1. Extract the ZIP.
2. Open the **AUTOMOBYANNEWETEY** folder, and open `index.html` in your browser (or use Live Server in VS Code).
3. For hosting, upload the contents of that folder to your existing website's root, keeping filenames and folder structure unchanged. Keep a backup of your current site first.

## Main files
- `index.html`: homepage, featured cars, brands and other home sections.
- `aboutus.html`: about page.
- `contactus.html`: contact page, WhatsApp, phone, map and social links.
- Each brand has its own HTML file, e.g. `mercedes.html`, `bmw.html`, `toyota.html`.
- `images/`: existing vehicle images, grouped into brands and individual vehicles.
- `styles/common.css`: shared brand colours, type, spacing and buttons.
- `styles/nav.css` and `styles/footer.css`: all-page navigation and footer styles.
- `styles/homepage.css`, `styles/commoncars.css`, `styles/aboutus.css`, `styles/contactus.css`: page-specific styling.
- `scripts/site.js`: mobile menu, desktop Car dropdown and expandable vehicle photo viewer.

## How to add a vehicle

1. Open the correct brand HTML file.
2. Search for `VEHICLE CARD START` and `VEHICLE CARD END`.
3. Copy **everything** from one start comment to its matching end comment.
4. Paste it after an existing card, before the closing `</section>` of the inventory.
5. Change the car title, year, condition, status, and specifications. Add or remove `<div class="spec">` entries as required.
6. Put the new vehicle photos in the appropriate brand folder inside `images/` and change the photo path in each image tag. The **first image** is the main preview.
7. The prefilled WhatsApp link can remain unchanged.
8. Update the vehicle count text in the inventory heading if you want the correct count with JavaScript disabled. With JavaScript enabled, it is counted automatically.

### Adding extra photos to a card

Inside the `PHOTOS START` / `PHOTOS END` section, copy an existing photo line and edit the path and description.

Example:

```html
<img src="images/bmw/YOUR-NEW-CAR/front.jpg" alt="BMW front view" loading="lazy" decoding="async">
<img src="images/bmw/YOUR-NEW-CAR/back.jpg" alt="BMW rear view" loading="lazy" decoding="async">
<img src="images/bmw/YOUR-NEW-CAR/interior.jpg" alt="BMW interior" loading="lazy" decoding="async">
```

You can add 1, 10 or more images. The gallery arranges the pictures automatically, and the photo viewer updates its image count. The layout wraps on phones and tablets. Use the real file names and extensions, including uppercase/lowercase letters.

## Adding a featured car to the homepage

In `index.html` copy a block from `FEATURED CARD START` to `FEATURED CARD END`. Paste inside the featured-grid, then edit the image path, name, category text and both links to the correct brand page. The grid automatically adapts.

Brand links and contact cards are also individually marked with START and END comments.

## Editing the colour scheme

At the top of `styles/common.css`, update the CSS variables, for example:

```css
--navy: #071e45;
--orange: #e64b25;
--orange-dark: #ba3315;
```

The original Automo logo is retained.

## Editing menus or contact details

The navigation and footer are present in every HTML file so they remain readable and usable even without JavaScript. If a new brand or contact link is introduced, update the corresponding menu/footer in every page. Existing WhatsApp, Instagram, Facebook and Google Maps URLs have been carried over.

## Before deploying

- Preview on both a phone and a laptop.
- Check each new image link and contact link.
- Review the data exceptions in `MAINTENANCE_NOTES.md`.
- Do not delete images that are referenced in the HTML.

## Editorial design update

- The homepage hero image is `images/editorial/automo-hero.webp`; the homepage story image is `images/editorial/automo-interior.webp`. Both are generated illustrative brand imagery, not photographs of vehicles claimed to be for sale. Actual stock photos in the inventory cards remain unchanged.
- The About hero uses the original transparent logo inside an angled CSS brand panel. No vehicle photo is used in that hero.
- The navigation styling in `styles/nav.css` uses fully clickable slanted link panels. The same markup is repeated across all pages.
- The contact cards are anchors, so the entire card works as a link. The embedded map can still be panned and zoomed; its title and separate directions bar link to the original Maps URL.
- The map iframe and directions links use the corrected AUTOMOBYANNEWETEY location supplied by the website owner: https://maps.app.goo.gl/3GEcBA8Nsw5qda386. If the location changes, update both the iframe and the shared map link on each page. The homepage hero is unmarked. The generated interior image shows a tonal Automo engraving integrated into the steering-wheel horn pad, with no separate logo overlay. The main vehicle-gallery photo retains its natural proportions; thumbnails fill their frames using cover sizing and each opens at full size.
- All icons are inline, accessible vector graphics; no icon CDN is required.


### Vehicle photo sizing

- The main photo in a vehicle gallery follows its intrinsic proportions, so portrait and landscape originals remain fully visible with no grey letterboxing. The first image may be taller than other cards if its source is portrait.
- Thumbnail boxes use a consistent 4:3 cover crop. Click any thumbnail to see the complete original photograph.
- New main images can be added or replaced without scripts or CSS edits; width/height attributes are optional and should match a newly substituted file when given.
