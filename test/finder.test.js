const test = require('node:test');
const assert = require('node:assert/strict');
const { findBattery, modelsFor, yearsFor, BATTERIES } = require('../app.js');

test('finds the battery for a car in range', () => {
  const result = findBattery('Ford', 'F-150', 2018);
  assert.equal(result.id, '65');
  assert.equal(result.price, BATTERIES['65'].price);
});

test('uses the right range when a model has several', () => {
  assert.equal(findBattery('Toyota', 'Camry', 2015).id, '24F');
  assert.equal(findBattery('Toyota', 'Camry', 2020).id, '48');
});

test('returns null for a year outside every range', () => {
  assert.equal(findBattery('Honda', 'Civic', 1990), null);
});

test('returns null for an unknown make or model', () => {
  assert.equal(findBattery('Nope', 'Civic', 2018), null);
  assert.equal(findBattery('Honda', 'Nope', 2018), null);
});

test('lists models for a make, and years for a model newest first', () => {
  assert.ok(modelsFor('Honda').includes('Civic'));
  assert.deepEqual(modelsFor('Nope'), []);
  const years = yearsFor('Honda', 'Civic');
  assert.equal(years[0], 2024);
  assert.equal(years[years.length - 1], 2012);
});

test('every fitment points at a battery in the price list', () => {
  const { FITMENTS } = require('../app.js');
  for (const make of Object.keys(FITMENTS)) {
    for (const model of Object.keys(FITMENTS[make])) {
      for (const range of FITMENTS[make][model]) {
        assert.ok(BATTERIES[range.group], `${make} ${model} -> ${range.group}`);
      }
    }
  }
});
