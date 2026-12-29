# Maintenance notes

The redesign preserves the original logo, existing brand navigation (Ferrari was not in the menu), social URLs, map URL, phone digits, and the vehicle details in the active brand inventory pages, except for the source inconsistencies below.

## Data to confirm before publishing

- **Acura:** The original Acura page was a duplicate Toyota page with LC300, Tundra and Mirai listings. The Toyota LC300 and Tundra already have their own listings on Toyota's page, with differing specifications. The Acura page now uses the supplied Acura RDX SH-AWD photos. No unprovided price, specifications or availability have been invented.
- **Toyota Mirai Limited:** The original Acura page contained a Mirai listing with nonexistent S-Class image paths and specifications that appear to be copied from another model. It is not published as Acura or Toyota inventory in this revision. The original source showed year 2024, price GHS 2,800,000, mileage 1,000 km, colour Mojave Silver (customizable), status Available, and electric-drive text. Please confirm the actual specifications, availability and photos before adding it to Toyota.
- **Ferrari:** The original page was excluded from the menus and contained Mercedes vehicles (S500 4MATIC, AMG G63 and GLE 580 4MATIC), not Ferrari vehicles. The page remains accessible by its existing filename but now directs Ferrari enquiries to Automo instead of showing unrelated stock.
- **Jeep:** All three original listings have missing placeholder image paths. Their supplied names/specifications are retained, with a note to request photos and confirm specifications. The engine and transmission descriptions appear to repeat unrelated placeholder values, so please check them before publishing.
- **BMW X6:** Featured heading says 2025 while the detailed BMW listing says 2024. Both were present in the original. Confirm the correct vehicle year.
- **Phone:** The original numeric WhatsApp link used 0244236979. The phone digits have been retained as a clickable Ghana telephone number, and vehicle purchase links use the original shared WhatsApp business-message link. This avoids the non-international local-format WhatsApp URL.
- The originally commented-out listings have not been activated.

## Technical cleanup

- Replaced empty Explore All Cars link with the homepage brand directory.
- Corrected the Range Rover and Ford featured links and the Honda navigation link.
- Replaced placeholder social links on Acura with the existing brand social URLs.
- Fixed trailing whitespace in Lexus image URLs.
- Removed duplicate gallery photo references and used the supplied rear view for the Mercedes G63.
- Removed exact duplicate backup assets and outdated duplicate CSS files. Large images were compressed/resized in place for site performance; their names were preserved.
- Site does not depend on externally loaded font or icon services.
- External destinations were retained as supplied. The website owner supplied the corrected AUTOMOBYANNEWETEY Google Maps URL and exact iframe; those are now used on the contact page and throughout the site. The other external URLs were not independently contacted.

## Second design revision

- All 36 vehicle listing cards and original listing image paths were verified unchanged. Only purchase-link icon markup changed.
- Two newly generated editorial images replace the repeated Maybach hero and the homepage G-Wagon photo. No generated image was added as actual stock. The About page features the original Automo logo instead of a vehicle image.
- The Google Maps iframe now uses the exact embed code provided by the owner.
- All 17 pages passed static path, image, link, HTML structure and JavaScript syntax checks. The local Chromium executable was unavailable, so a live viewport test was not performed.

## Location and editorial branding correction

- Updated all Google Maps navigation links and the embedded map using the exact corrected URLs supplied by the website owner.
- Added the original transparent Automo logo as a responsive website overlay to both generated editorial images; vehicle inventory images remain untouched.

## Final image and gallery refinements

- Removed the visible illustrative imagery captions and both separate editorial-logo overlays from the homepage. The images remain generated brand concepts, separate from actual stock photography.
- Edited the interior visual to integrate Automo branding into the leather steering-wheel horn pad.
- All main inventory photos now use their original aspect ratios without letterboxing. Gallery thumbnails fill their 4:3 boxes (edges can be cropped), and the enlarged viewer preserves the complete original.
- The real listing image files, image paths, vehicle facts, contact details, navigation and Google Maps correction were preserved. Three stock cards lacking photos retain their intentionally labeled empty state.

## Mobile headers and brand banners

- Homepage photo fills the complete hero on mobile and tablet, behind the text and links. The desktop homepage is unchanged.
- About Us uses the original logo as a low-opacity white background graphic on mobile; its desktop logo panel is unchanged.
- Each of the 14 brand pages uses a packaged manufacturer emblem photo in its heading. To change it, edit the image path in the clearly marked BRAND BACKGROUND block. Adjust the brand-focus percentage to change the vertical crop; use the brand-wordmark class to preserve wider emblems.
- Updated all 17 page footers to 2016, the founding year supplied by the owner.
- Existing vehicle listings, inventory imagery and contact destinations were not changed.
