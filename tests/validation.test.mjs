// Run with: node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Validator } from '../validation.js';

// Every column name the README documents as accepted.
const ID_COLUMNS = ['Employee ID', 'ID', 'id'];
const ENGLISH_COLUMNS = ['English Name', 'Name_EN', 'nameEn'];
const ARABIC_COLUMNS = ['Arabic Name', 'Name_AR', 'nameAr'];

for (const id of ID_COLUMNS) {
    for (const en of ENGLISH_COLUMNS) {
        for (const ar of ARABIC_COLUMNS) {
            test(`accepts columns: ${id}, ${en}, ${ar}`, () => {
                const rows = [{ [id]: 'EMP001', [en]: 'Ahmed Mohamed', [ar]: 'أحمد محمد' }];

                assert.deepEqual(Validator.validateData(rows), { valid: true });
                assert.deepEqual(Validator.normalizeData(rows), [
                    { id: 'EMP001', nameEn: 'Ahmed Mohamed', nameAr: 'أحمد محمد' }
                ]);
            });
        }
    }
}

test('names every missing required column', () => {
    const result = Validator.validateData([{ Department: 'Sales' }]);

    assert.equal(result.valid, false);
    assert.equal(result.error, 'Missing required columns: Employee ID, Arabic Name, English Name');
});
