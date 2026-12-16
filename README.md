# Infinity Homestay website

A static, responsive website built with HTML, CSS and JavaScript. The supplied property and room photographs are kept in `assets/images/`.

## Run locally

Open `index.html` in a browser, or serve this folder with a local static server.

## Configure before launch

1. Open `site-config.js` and set `INFINITY_WHATSAPP_NUMBER` to the property's confirmed WhatsApp number in international format, digits only (for example, `9198XXXXXXXX`).
2. Confirm the contact details, map pin, check-in/check-out times and room availability with the property owner.
3. Confirm each room's occupancy, facilities and nightly rate. The site intentionally does not invent rates or amenities.
4. Confirm that the sightseeing, transport, meal, BBQ and bonfire arrangements described on the site are actually offered and note any charges.
5. Add guest reviews only with the guest's permission and accurate attribution.

The enquiry form will not open WhatsApp until a valid number is configured. This prevents messages being sent to the placeholder number that was present in the supplied project.

## Update JavaScript

`script.ts` is the TypeScript source and `script.js` is the browser file. Run `npm install` and `npm run build` after editing `script.ts`.
