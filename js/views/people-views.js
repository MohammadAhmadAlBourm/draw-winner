// The Winners and Employees pages. Both are a DataTable over the same people.

import { $, el, icon, isolated } from '../dom.js';
import { t, namesOf } from '../i18n.js';
import { DataTable } from '../components/data-table.js';

const SEARCH_KEYS = ['nameEn', 'nameAr', 'id'];

/** Name in the interface language first, then the other language, then the ID. */
function identityColumns() {
    const [first, second] = namesOf({ nameEn: 'nameEn', nameAr: 'nameAr' });
    const nameColumn = ({ text: key, lang }, options) => ({
        key,
        label: `column.${key}`,
        cell: (person) => isolated(person[key], lang),
        ...options
    });

    return [
        nameColumn(first, { rowHeader: true }),
        nameColumn(second, { class: 'cell--second' }),
        {
            key: 'id',
            label: 'column.id',
            class: 'cell--id',
            cell: (person) => isolated(person.id, 'en')
        }
    ];
}

class PeopleView {
    /** @param {string} name Prefix of the element ids in index.html */
    constructor(name, tableOptions) {
        this.intro = $(`#${name}Intro`);
        this.empty = $(`#${name}Empty`);
        this.tableRoot = $(`#${name}Table`);
        this.table = new DataTable(this.tableRoot, { name, searchKeys: SEARCH_KEYS, ...tableOptions });
    }

    renderRows(rows) {
        const isEmpty = rows.length === 0;
        this.intro.hidden = isEmpty;
        this.tableRoot.hidden = isEmpty;
        this.empty.hidden = !isEmpty;
        if (!isEmpty) this.table.setRows(rows);
    }

    /** Column order and labels depend on the language, so the controls are rebuilt. */
    changeLanguage() {
        this.table.body = null;
    }

    resetTable() {
        this.table.clear();
    }
}

export class WinnersView extends PeopleView {
    constructor() {
        super('winners', {
            caption: 'winners.caption',
            modifier: 'table--ranked',
            sort: { key: 'order', direction: 'ascending' },
            columns: () => [
                {
                    key: 'order',
                    label: 'column.order',
                    class: 'cell--order',
                    cell: (person) => el('strong', { text: person.order })
                },
                ...identityColumns()
            ]
        });
    }

    render({ winners }) {
        $('#winnersSummary').textContent = t('winners.intro', { count: winners.length });
        this.renderRows(winners.map((winner, index) => ({ ...winner, order: index + 1 })));
    }
}

export class EmployeesView extends PeopleView {
    constructor() {
        super('employees', {
            caption: 'employees.caption',
            sort: { key: 'id', direction: 'ascending' },
            filters: [
                { value: 'all', label: 'employees.all', test: () => true },
                { value: 'in', label: 'employees.in', test: (person) => !person.order },
                { value: 'won', label: 'employees.won', test: (person) => Boolean(person.order) }
            ],
            columns: () => [
                ...identityColumns(),
                { key: 'order', label: 'column.status', class: 'cell--status', cell: renderStatus }
            ]
        });
    }

    render({ employees, winners, fileName }) {
        $('#employeesFile').textContent = fileName;
        this.renderRows([
            ...employees,
            ...winners.map((winner, index) => ({ ...winner, order: index + 1 }))
        ]);
    }
}

function renderStatus({ order }) {
    return order
        ? el('span', { class: 'status status--won' }, icon('trophy'), t('employees.statusWon', { order }))
        : el('span', { class: 'status', text: t('employees.statusIn') });
}
