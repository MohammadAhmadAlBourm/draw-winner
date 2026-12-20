// Search, sort and paging for data tables. Pure functions, covered by tests/table-query.test.mjs.

const collator = new Intl.Collator(['en', 'ar'], { numeric: true, sensitivity: 'base' });

/** Folds case, accents, Arabic vowel marks and letter variants so typing is forgiving. */
export function foldText(value) {
    return String(value)
        .normalize('NFKD')
        .replace(/[\p{M}\u0640]/gu, '')
        .replace(/ى/g, 'ي')
        .replace(/ة/g, 'ه')
        .toLowerCase()
        .trim();
}

/** Keeps rows where every typed word appears somewhere in the given fields. */
export function searchRows(rows, query, keys) {
    const words = foldText(query).split(/\s+/).filter(Boolean);
    if (words.length === 0) return rows;

    return rows.filter((row) => {
        const haystack = foldText(keys.map((key) => row[key]).join(' '));
        return words.every((word) => haystack.includes(word));
    });
}

/** Sorts a copy. Rows without a value for the key (no winner order yet) always go last. */
export function sortRows(rows, key, direction = 'ascending') {
    const sign = direction === 'descending' ? -1 : 1;

    return [...rows].sort((a, b) => {
        const first = a[key] ?? null;
        const second = b[key] ?? null;
        if (first === null || second === null) return (first === null) - (second === null);
        return sign * collator.compare(String(first), String(second));
    });
}

/** Returns one page and clamps the page number to what exists. */
export function pageRows(rows, page, pageSize) {
    const pages = Math.max(1, Math.ceil(rows.length / pageSize));
    const current = Math.min(Math.max(1, page), pages);
    const start = (current - 1) * pageSize;
    const visible = rows.slice(start, start + pageSize);

    return {
        rows: visible,
        page: current,
        pages,
        from: rows.length === 0 ? 0 : start + 1,
        to: start + visible.length
    };
}
