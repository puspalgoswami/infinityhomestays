# Cleanup notes

- Replaced broad, repetitive marketing phrases with direct descriptions of the property and enquiry process.
- Removed the unverified guest-review placeholder rather than presenting it as a testimonial.
- Reframed the package tiles as enquiry types so they are not mistaken for priced or confirmed packages.
- Removed the hard-coded WhatsApp placeholder number and floating WhatsApp shortcuts. The number is now configured in `site-config.js`; the enquiry form refuses to open WhatsApp until a valid number is supplied.
- Made room selections carry through to the contact form and prefill the selected rooms in the enquiry message.
- Added keyboard Escape handling for the mobile navigation and retained reduced-motion handling for the booking scroll.
- Removed a stylesheet reference to a missing `background.jpg`.
- Kept the supplied property photos, room catalogue, map link, visual identity and existing page structure.
- Left rates, occupancy, facilities, contact details and operational policies unfilled where the source project did not provide verified values.
