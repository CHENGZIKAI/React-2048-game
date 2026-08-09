const movementKeyCodes = new Set([37, 38, 39, 40, 65, 68, 83, 87]);

function isMovementKeyCode(keyCode) {
  return movementKeyCodes.has(keyCode);
}

module.exports = { isMovementKeyCode };
