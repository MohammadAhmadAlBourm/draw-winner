// Run with: node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { MESSAGES, setLocale, t } from '../js/i18n.js';
import { Validator } from '../validation.js';

const placeholders = (message) => {
    const forms = typeof message === 'object' ? [message.other] : [message];
    return forms.flatMap((form) => [...form.matchAll(/\{(\w+)\}/g)].map((match) => match[1])).sort();
};

test('both languages define the same messages with the same placeholders', () => {
    assert.deepEqual(Object.keys(MESSAGES.ar).sort(), Object.keys(MESSAGES.en).sort());
    for (const key of Object.keys(MESSAGES.en)) {
        assert.deepEqual(placeholders(MESSAGES.ar[key]), placeholders(MESSAGES.en[key]), key);
    }
});

test('every message key used in index.html exists', async () => {
    const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
    const keys = [...html.matchAll(/data-i18n(?:-label|-placeholder)?="([^"]+)"/g)].map((match) => match[1]);
    assert.ok(keys.length > 20);
    for (const key of keys) assert.ok(key in MESSAGES.en, key);
});

test('every validation error has a message', () => {
    const results = [
        Validator.validateFile(null),
        Validator.validateFile({ name: 'list.pdf', size: 1 }),
        Validator.validateFile({ name: 'list.xlsx', size: 11 * 1024 * 1024 }),
        Validator.validateData([]),
        Validator.validateData([{ Department: 'Sales' }])
    ];
    for (const result of results) {
        assert.equal(result.valid, false);
        assert.ok(`error.${result.code}` in MESSAGES.en, result.code);
    }
});

test('picks plural forms per language', () => {
    setLocale('en');
    assert.equal(t('list.loaded', { count: 1 }), '1 employee loaded');
    assert.equal(t('list.loaded', { count: 15 }), '15 employees loaded');

    setLocale('ar');
    assert.equal(t('list.loaded', { count: 2 }), 'تم تحميل موظفَين');
    assert.equal(t('list.loaded', { count: 5 }), 'تم تحميل 5 موظفين');
    assert.equal(t('list.loaded', { count: 15 }), 'تم تحميل 15 موظفًا');
    setLocale('en');
});
