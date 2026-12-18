# New Car Battery

One-page website for New Car Battery, a 24/7 mobile car battery replacement
service in Brisbane, the Gold Coast, Logan, Ipswich and the Redlands.

Built for someone with a car that won't start: the phone number is the biggest thing
on the page, with call and text buttons, a call bar fixed to the bottom on phones,
and the fitted starting price for each vehicle type.

Plain HTML, CSS and JavaScript: no build step, nothing to install.
Live at https://shahalami1.github.io/my-project/ (GitHub Pages, from `main`).

## Make changes

- **Prices and vehicle types:** edit `VEHICLES` at the top of `app.js`.
- **Reviews:** edit the reviews section in `index.html`.
- **Phone number:** edit `PHONE` in `app.js`, and the `tel:` links in `index.html`.
- **Hours, areas, address, warranty, ABN:** edit `index.html`.

Details taken from newcarbattery.com.au (pricing updated November 2026).

## Tests

```bash
node --test test/finder.test.js
```
