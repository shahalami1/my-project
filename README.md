# New Car Battery

A one-page website for a car battery shop. Visitors pick their car's make, model
and year to see which battery fits and its fitted price, then call to book.

Plain HTML, CSS and JavaScript: no build step, nothing to install.

## Use it

Open `index.html` in a browser. To put it online, upload the files to any static
host (GitHub Pages, Netlify, and so on).

## Make it yours

- **Shop name, phone, address, hours:** edit `index.html` (the phone number also
  appears in `app.js`, on the "Call to book fitting" button).
- **Prices and battery specs:** edit `BATTERIES` at the top of `app.js`.
- **Which car takes which battery:** edit `FITMENTS` in `app.js`. Year ranges are
  inclusive.

The car-to-battery list is sample data. Check it against your supplier's fitment
guide before going live.

## Tests

```bash
node --test test/finder.test.js
```
