const { test } = require('node:test');
const assert = require('node:assert/strict');
const { calculateRemainingStock } = require('../src/stock');

test('valid stock calculation returns remaining stock', () => {
  assert.equal(calculateRemainingStock(100, 35), 65);
  assert.equal(calculateRemainingStock(10, 10), 0);
});

test('invalid stock calculation throws an error', () => {
  assert.throws(() => calculateRemainingStock(10, 15), /Sold cannot exceed quantity/);
  assert.throws(() => calculateRemainingStock(-5, 2), /non-negative integers/);
  assert.throws(() => calculateRemainingStock(5, -1), /non-negative integers/);
  assert.throws(() => calculateRemainingStock(10.5, 2), /must be integers/);
  assert.throws(() => calculateRemainingStock('10', 2), /must be integers/);
});
