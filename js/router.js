// Shows one view at a time based on the address (#draw, #winners, #employees),
// so the back button and direct links work.

import { $ } from './dom.js';
import { t } from './i18n.js';

const VIEWS = ['draw', 'winners', 'employees'];

export class Router {
    constructor(onChange) {
        this.onChange = onChange;
        addEventListener('hashchange', () => {
            // The skip link points at #main, which is not a view.
            if (location.hash === '#main') return;
            this.show(this.fromAddress());
            $('#viewTitle').focus({ preventScroll: true });
            scrollTo(0, 0);
        });
        this.current = this.fromAddress();
    }

    fromAddress() {
        const name = location.hash.slice(1);
        return VIEWS.includes(name) ? name : 'draw';
    }

    go(view) {
        if (this.current !== view) location.hash = view;
    }

    show(view = this.current) {
        this.current = view;

        for (const section of document.querySelectorAll('[data-view]')) {
            section.hidden = section.dataset.view !== view;
        }
        for (const link of document.querySelectorAll('.nav__link')) {
            if (link.hash === `#${view}`) link.setAttribute('aria-current', 'page');
            else link.removeAttribute('aria-current');
        }

        const title = t(`nav.${view}`);
        $('#viewTitle').textContent = title;
        document.title = `${title} | ${t('app.name')}`;
        this.onChange(view);
    }
}
