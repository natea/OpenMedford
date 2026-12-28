// Tests for the Medford parcel map's search, links and geometry helpers. Run: node --test medford/map/
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const L = require('./logic.js');

// Two parcels and one structure in the data file's shape, already decoded.
const square = [[[0, 0, 10, 0, 10, 10, 0, 10]]];
const P = [
  ['F_762605_2977645', 'M-09-13', '85 GEORGE P HASSETT DR', 'FEE', 77057, 89298, '', 1, 8350, square, [['M-09_13', '85 GEORGE P HASSETT DR']]],
  ['F_1_2', 'L-05-31B', '12 FOREST ST', 'FEE', 100, null, 'multiple_assessor_rows', 2, 9, [[[20, 0, 30, 0, 30, 10, 20, 10]]],
    [['L-05-31B_1', '12 FOREST ST #1'], ['L-05-31B_2', '12 FOREST ST #2']]],
];
const B = [[1, '231408_908612', 'ROOFPRINT', '2011', 'DIGITALGLOBE 2011 30CM ORTHO', 28.78, '', [[[2, 2, 4, 2, 4, 4, 2, 4]]], [[0, 100]]]];

test('addresses match with long or short suffixes and any case', () => {
  assert.equal(L.normAddress('85 George P. Hassett Drive'), '85 GEORGE P HASSETT DR');
  assert.equal(L.normAddress('10  Main Avenue'), L.normAddress('10 MAIN AV'));
  assert.equal(L.normAddress('3 Elm Terrace'), '3 ELM TR');
});

test('identifiers match with any separator and leading zeros', () => {
  for (const s of ['M-09-13', 'm 9 13', 'M-09_13', ' M 09-13 ']) assert.equal(L.normId(s), 'M-9-13');
  assert.equal(L.normId('F_762605_2977645'), 'F-762605-2977645');
  assert.equal(L.normId('231408_908612'), '231408-908612');
});

test('search finds a parcel by address, LOC_ID, map-parcel id and a unit address', () => {
  const list = L.entries(P, B);
  assert.deepEqual(L.search(list, '85 george p hassett drive')[0][4], ['p', 0]);
  assert.deepEqual(L.search(list, 'F_762605_2977645')[0][4], ['p', 0]);
  assert.deepEqual(L.search(list, 'M-09-13')[0][4], ['p', 0]);
  assert.deepEqual(L.search(list, 'l-5-31b')[0][4], ['p', 1]);
  const unit = L.search(list, '12 forest st #2');
  assert.equal(unit[0][2], '12 FOREST ST #2');
  assert.deepEqual(unit[0][4], ['p', 1]);
});

test('search finds a structure by STRUCT_ID', () => {
  const hits = L.search(L.entries(P, B), '231408_908612');
  assert.deepEqual(hits[0][4], ['b', 0]);
  assert.match(hits[0][2], /STRUCT_ID/);
});

test('a short or empty query returns nothing', () => {
  assert.deepEqual(L.search(L.entries(P, B), 'x'), []);
  assert.deepEqual(L.search(L.entries(P, B), ''), []);
});

test('links round-trip a selection, and the atlas link uses its own keys', () => {
  for (const sel of [['p', 0], ['p', 1], ['b', 0]]) assert.deepEqual(L.fromHash(L.toHash(sel, P, B), P, B), sel);
  assert.equal(L.toHash(['b', 0], P, B), '#struct=231408_908612');
  assert.equal(L.atlasHash(['b', 0], P, B), '#row=1');
  assert.equal(L.atlasHash(['p', 0], P, B), '#lot=F_762605_2977645');
  assert.equal(L.walkHash(['p', 1], P, B), '#to=25.0,5.0');
  assert.equal(L.walkHash(['b', 0], P, B), '#to=3.0,3.0');
  assert.equal(L.walkHash(null, P, B), '');
  assert.deepEqual(L.fromHash('#par=m-9-13', P, B), ['p', 0]);
  assert.deepEqual(L.fromHash('#row=1', P, B), ['b', 0]);
  assert.equal(L.fromHash('#lot=NOPE', P, B), null);
  assert.equal(L.fromHash('', P, B), null);
});

test('rings decode from steps, and points test inside them', () => {
  const polys = L.decode([[[100, 200, 10, 0, 0, 10, -10, 0]]]);
  assert.deepEqual(polys, [[[100, 200, 110, 200, 110, 210, 100, 210]]]);
  assert.equal(L.inside(polys, 105, 205), true);
  assert.equal(L.inside(polys, 115, 205), false);
  assert.deepEqual(L.bounds(polys), [100, 200, 110, 210]);
  const holed = L.decode([[[0, 0, 10, 0, 0, 10, -10, 0], [4, 4, 2, 0, 0, 2, -2, 0]]]);
  assert.equal(L.inside(holed, 5, 5), false);
  assert.equal(L.inside(holed, 1, 1), true);
});
