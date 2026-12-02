import assert from 'node:assert/strict';
import test from 'node:test';
import { doseKey } from '../src/utils/helpers.js';

test('a dose belongs to its scheduled local calendar day', () => {
  const key = date => doseKey('one', 'two', '08:00', 0, date);
  const logged = key(new Date(2026, 11, 31, 8));
  assert.equal(key(new Date(2026, 11, 31, 23, 59)), logged);
  const prior = { [logged]: 'taken', 'one-two-08:00-0': 'missed' };
  assert.equal(prior[key(new Date(2027, 0, 1))], undefined);
  assert.equal(prior[logged], 'taken');
});
