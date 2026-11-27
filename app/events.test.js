const test = require('node:test');
const assert = require('node:assert');
const { events } = require('./events');

test('every event has a title, a venue and a positive seat count', () => {
  for (const e of events) {
    assert.ok(e.title && e.venue && e.seats > 0);
  }
});
