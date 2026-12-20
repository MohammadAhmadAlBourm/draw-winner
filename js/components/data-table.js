// Data table with search, an optional filter, sortable columns and paging.
// On phones the rows stack and sorting moves to a select (see components.css).

import { el, icon } from '../dom.js';
import { t } from '../i18n.js';
import { searchRows, sortRows, pageRows } from './table-query.js';

const PAGE_SIZE = 25;

export class DataTable {
    /**
     * @param {HTMLElement} root
     * @param {object} options
     * @param {string} options.name        Prefix for ids and radio names
     * @param {string} options.caption     Message key describing the table
     * @param {string} [options.modifier]  Extra class for the table element
     * @param {string[]} options.searchKeys
     * @param {{key: string, direction: string}} options.sort
     * @param {Function} options.columns   Returns [{ key, label, class, rowHeader, cell(row) }]
     * @param {Array} [options.filters]    [{ value, label, test(row) }], the first is the default
     */
    constructor(root, options) {
        this.root = root;
        this.options = options;
        this.rows = [];
        this.query = '';
        this.filter = options.filters?.[0].value ?? null;
        this.sort = { ...options.sort };
        this.page = 1;
        this.printing = false;

        addEventListener('beforeprint', () => this.setPrinting(true));
        addEventListener('afterprint', () => this.setPrinting(false));
    }

    setRows(rows) {
        this.rows = rows;
        if (!this.body) this.build();
        this.update();
    }

    /** Returns to the first page with no search or filter, for a new list. */
    clear() {
        this.query = '';
        this.filter = this.options.filters?.[0].value ?? null;
        this.sort = { ...this.options.sort };
        this.page = 1;
        this.body = null;
    }

    /** Rebuilds the controls, for example after a language change. */
    build() {
        const { name } = this.options;

        this.search = el('input', {
            class: 'field__control',
            type: 'search',
            id: `${name}Search`,
            autocomplete: 'off',
            spellcheck: 'false',
            'aria-label': t('table.search'),
            placeholder: t('table.search'),
            on: {
                input: () => {
                    this.query = this.search.value;
                    this.page = 1;
                    this.update();
                }
            }
        });
        this.search.value = this.query;

        this.sortSelect = el('select', {
            class: 'field__control',
            id: `${name}Sort`,
            on: { change: () => this.setSort(this.sortSelect.value, 'ascending') }
        }, ...this.options.columns().map((column) => el('option', { value: column.key, text: t(column.label) })));

        this.body = el('div', { class: 'panel' });
        this.status = el('p', { class: 'visually-hidden', role: 'status' });

        this.root.replaceChildren(
            el('div', { class: 'table-toolbar' },
                el('div', { class: 'field field--search' }, icon('search'), this.search),
                this.buildFilters(),
                el('div', { class: 'field table-toolbar__sort' },
                    el('label', { class: 'field__label', for: `${name}Sort`, text: t('table.sort') }),
                    this.sortSelect
                )
            ),
            this.body,
            this.status
        );
    }

    buildFilters() {
        const { filters, name } = this.options;
        if (!filters) return null;

        this.filterLabels = new Map();
        const choices = filters.map((filter) => {
            const label = el('span');
            this.filterLabels.set(filter.value, label);
            return el('label', { class: 'segmented__option' },
                el('input', {
                    type: 'radio',
                    name: `${name}Filter`,
                    value: filter.value,
                    checked: filter.value === this.filter,
                    on: {
                        change: () => {
                            this.filter = filter.value;
                            this.page = 1;
                            this.update();
                        }
                    }
                }),
                label
            );
        });

        return el('fieldset', { class: 'segmented' },
            el('legend', { class: 'visually-hidden', text: t('employees.filter') }),
            ...choices
        );
    }

    setSort(key, direction) {
        this.sort = { key, direction };
        this.page = 1;
        this.update();
    }

    setPrinting(printing) {
        this.printing = printing;
        if (this.body) this.update();
    }

    update() {
        const { filters, searchKeys } = this.options;

        for (const filter of filters ?? []) {
            this.filterLabels.get(filter.value).textContent =
                `${t(filter.label)} ${this.rows.filter(filter.test).length}`;
        }

        const active = filters?.find((filter) => filter.value === this.filter);
        const filtered = active ? this.rows.filter(active.test) : this.rows;
        const matches = searchRows(filtered, this.query, searchKeys);
        const sorted = sortRows(matches, this.sort.key, this.sort.direction);
        const result = pageRows(sorted, this.page, this.printing ? Number.MAX_SAFE_INTEGER : PAGE_SIZE);
        this.page = result.page;
        this.sortSelect.value = this.sort.key;

        // Rebuilding replaces the button that was pressed, so put focus back on its successor.
        const focusKey = this.body.contains(document.activeElement)
            ? document.activeElement.dataset.focus
            : null;

        if (matches.length === 0) {
            this.body.replaceChildren(this.renderNoMatches());
        } else {
            this.body.replaceChildren(...[
                this.renderTable(result.rows),
                result.pages > 1 ? this.renderPagination(result, matches.length) : null
            ].filter(Boolean));
        }

        if (focusKey) {
            const target = this.body.querySelector(`[data-focus="${focusKey}"]:not(:disabled)`)
                ?? this.body.querySelector('.pagination button:not(:disabled)');
            target?.focus();
        }

        this.status.textContent = matches.length === 0
            ? t('table.noMatches')
            : t('table.range', { from: result.from, to: result.to, total: matches.length });
    }

    renderTable(rows) {
        const columns = this.options.columns();

        // Explicit roles keep the table semantics when the phone layout changes `display`.
        return el('table', { class: `table ${this.options.modifier ?? ''}`.trim(), role: 'table' },
            el('caption', { class: 'visually-hidden', text: t(this.options.caption) }),
            el('thead', { role: 'rowgroup' },
                el('tr', { role: 'row' }, ...columns.map((column) => this.renderHeading(column)))
            ),
            el('tbody', { role: 'rowgroup' },
                ...rows.map((row) => el('tr', { role: 'row' }, ...columns.map((column) =>
                    el(column.rowHeader ? 'th' : 'td', {
                        class: column.class,
                        role: column.rowHeader ? 'rowheader' : 'cell',
                        scope: column.rowHeader ? 'row' : null
                    }, column.cell(row))
                )))
            )
        );
    }

    renderHeading(column) {
        const sorted = this.sort.key === column.key;
        const ascending = this.sort.direction === 'ascending';
        const symbol = !sorted ? 'chevrons-up-down' : ascending ? 'arrow-up' : 'arrow-down';

        return el('th', {
            class: column.class,
            role: 'columnheader',
            scope: 'col',
            'aria-sort': sorted ? this.sort.direction : 'none'
        },
            el('button', {
                class: 'sort',
                type: 'button',
                'data-focus': `sort-${column.key}`,
                on: { click: () => this.setSort(column.key, sorted && ascending ? 'descending' : 'ascending') }
            }, t(column.label), icon(symbol))
        );
    }

    renderPagination({ from, to, page, pages }, total) {
        const step = (delta, label, symbol) => el('button', {
            class: 'btn btn--secondary btn--icon',
            type: 'button',
            'aria-label': t(label),
            'data-focus': label,
            disabled: page + delta < 1 || page + delta > pages,
            on: {
                click: () => {
                    this.page += delta;
                    this.update();
                }
            }
        }, icon(symbol, 'icon--directional'));

        return el('nav', { class: 'pagination', 'aria-label': t('table.pages') },
            el('span', { text: t('table.range', { from, to, total }) }),
            el('div', { class: 'pagination__controls' },
                step(-1, 'table.previous', 'chevron-left'),
                step(1, 'table.next', 'chevron-right')
            )
        );
    }

    renderNoMatches() {
        return el('div', { class: 'empty' },
            icon('search'),
            el('h2', { text: t('table.noMatches') }),
            el('p', { text: t('table.noMatchesHint') }),
            el('button', {
                class: 'btn btn--secondary',
                type: 'button',
                text: t('table.clear'),
                on: {
                    click: () => {
                        this.clear();
                        this.build();
                        this.update();
                        this.search.focus();
                    }
                }
            })
        );
    }
}
