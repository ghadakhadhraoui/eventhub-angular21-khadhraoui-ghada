import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { EVENTS } from '../src/app/data/events.ts';
import { filterEvents, toggleFavorite, findEvent } from '../src/app/data/event-logic.ts';

test('dataset has six unique events, three categories and two free events', () => {
  assert.ok(EVENTS.length >= 6);
  assert.equal(new Set(EVENTS.map(e => e.id)).size, EVENTS.length);
  assert.ok(new Set(EVENTS.map(e => e.category)).size >= 3);
  assert.ok(EVENTS.filter(e => e.price === 0).length >= 2);
  for (const e of EVENTS) {
    for (const key of ['title', 'category', 'date', 'place', 'imageUrl', 'description']) assert.ok(e[key]);
    assert.ok(Number.isFinite(Date.parse(e.date)));
    assert.ok(e.price >= 0);
    const path = new URL('../public/' + e.imageUrl, import.meta.url);
    assert.ok(existsSync(path));
    assert.equal(readFileSync(path).subarray(1, 4).toString(), 'PNG');
  }
});
test('All returns the initial list', () => assert.equal(filterEvents(EVENTS,'All',[],false).length,6));
test('Workshop filter returns only workshops', () => assert.deepEqual(filterEvents(EVENTS,'Workshop',[],false).map(e=>e.id),[1,4]));
test('empty favorites shows no events', () => assert.deepEqual(filterEvents(EVENTS,'All',[],true),[]));
test('adding and removing favorites updates counts and prevents duplicates', () => {
  let ids = toggleFavorite([],1); assert.deepEqual(ids,[1]);
  ids = toggleFavorite(ids,2); assert.equal(ids.length,2);
  ids = toggleFavorite(ids,1); assert.deepEqual(ids,[2]);
  ids = toggleFavorite(ids,2); assert.equal(ids.length,0);
});
test('favorites filter combines with category filter', () => {
  assert.deepEqual(filterEvents(EVENTS,'All',[1,3],true).map(e=>e.id),[1,3]);
  assert.deepEqual(filterEvents(EVENTS,'Sport',[1,3],true).map(e=>e.id),[3]);
  assert.deepEqual(filterEvents(EVENTS,'Talk',[1,3],true),[]);
});
test('valid route ID matches event', () => assert.equal(findEvent(EVENTS,'2')?.title,'Artificial Intelligence Conference'));
test('nonexistent numeric ID and invalid IDs are handled', () => {
  for(const id of ['999','abc','1.5','1e0','-1','',undefined]) assert.equal(findEvent(EVENTS,id),undefined);
});

