const assert = require('node:assert/strict');
const test = require('node:test');

const { isMovementKeyCode } = require('../src/utils/keyboard');

test('only movement keys enter the debounced movement handler', () => {
  assert.equal(isMovementKeyCode(13), false);
  assert.equal(isMovementKeyCode(32), false);
  assert.equal(isMovementKeyCode(39), true);
  assert.equal(isMovementKeyCode(68), true);
  assert.equal(isMovementKeyCode(90), false);
});
