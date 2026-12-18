const test = require('node:test');
const assert = require('node:assert/strict');
const { VEHICLES, PHONE, priceFor, formatPrice } = require('../app.js');

test('has the five vehicle types with their starting prices', () => {
  assert.deepEqual(
    VEHICLES.map((v) => [v.id, v.from]),
    [['car', 199], ['suv', 249], ['4wd', 299], ['efb', 300], ['agm', 350]],
  );
});

test('looks up the price for a vehicle type', () => {
  assert.equal(priceFor('suv').from, 249);
  assert.equal(priceFor('agm').label, 'AGM stop-start');
});

test('returns null for an unknown vehicle type', () => {
  assert.equal(priceFor('boat'), null);
});

test('formats prices in Australian dollars', () => {
  assert.equal(formatPrice(199), '$199');
});

test('phone number has a display form and a dialable form', () => {
  assert.equal(PHONE.display, '0422 771 992');
  assert.equal(PHONE.tel, '+61422771992');
});
