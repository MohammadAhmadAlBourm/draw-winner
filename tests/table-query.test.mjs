// Run with: node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchRows, sortRows, pageRows } from '../js/components/table-query.js';

const PEOPLE = [
    { id: 'EMP10', nameEn: 'José Álvarez', nameAr: 'خوسيه ألفاريز', order: 2 },
    { id: 'EMP2', nameEn: 'Huda Mansour', nameAr: 'هُدى منصور' },
    { id: 'EMP1', nameEn: 'Fatima Ali', nameAr: 'فاطمة علي', order: 1 }
];
const KEYS = ['nameEn', 'nameAr', 'id'];
const ids = (rows) => rows.map((row) => row.id);

test('search ignores case, accents and word order', () => {
    assert.deepEqual(ids(searchRows(PEOPLE, 'alvarez jose', KEYS)), ['EMP10']);
    assert.deepEqual(ids(searchRows(PEOPLE, '  emp2 ', KEYS)), ['EMP2']);
});

test('search treats Arabic spelling variants as the same letter', () => {
    assert.deepEqual(ids(searchRows(PEOPLE, 'هدي', KEYS)), ['EMP2']);
    assert.deepEqual(ids(searchRows(PEOPLE, 'فاطمه', KEYS)), ['EMP1']);
    assert.deepEqual(ids(searchRows(PEOPLE, 'الفاريز', KEYS)), ['EMP10']);
});

test('an empty search keeps every row', () => {
    assert.equal(searchRows(PEOPLE, '   ', KEYS).length, 3);
});

test('sorts IDs numerically without changing the original list', () => {
    assert.deepEqual(ids(sortRows(PEOPLE, 'id')), ['EMP1', 'EMP2', 'EMP10']);
    assert.deepEqual(ids(sortRows(PEOPLE, 'id', 'descending')), ['EMP10', 'EMP2', 'EMP1']);
    assert.deepEqual(ids(PEOPLE), ['EMP10', 'EMP2', 'EMP1']);
});

test('people who have not won sort last in both directions', () => {
    assert.deepEqual(ids(sortRows(PEOPLE, 'order')), ['EMP1', 'EMP10', 'EMP2']);
    assert.deepEqual(ids(sortRows(PEOPLE, 'order', 'descending')), ['EMP10', 'EMP1', 'EMP2']);
});

test('pages rows and clamps an out of range page', () => {
    const rows = Array.from({ length: 55 }, (_, index) => index + 1);

    const last = pageRows(rows, 99, 25);
    assert.deepEqual([last.page, last.pages, last.from, last.to], [3, 3, 51, 55]);
    assert.deepEqual(last.rows, [51, 52, 53, 54, 55]);

    const none = pageRows([], 1, 25);
    assert.deepEqual([none.page, none.pages, none.from, none.to], [1, 1, 0, 0]);
});
