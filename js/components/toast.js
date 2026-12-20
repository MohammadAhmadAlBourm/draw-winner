// Short messages in the corner of the screen, one at a time. They never take focus.

import { $, el, icon } from '../dom.js';
import { t } from '../i18n.js';

const ICONS = {
    success: 'circle-check',
    error: 'circle-alert',
    warning: 'triangle-alert',
    info: 'info'
};

// Errors explain how to recover, so they stay long enough to act on.
const DURATION = { success: 5000, info: 5000, warning: 8000, error: 12000 };

export function clearToasts() {
    $('#toasts').replaceChildren();
}

export function showToast(message, type = 'info') {
    const toast = el('div', { class: `toast toast--${type}` },
        icon(ICONS[type]),
        el('p', { class: 'toast__text', text: message }),
        el('button', {
            class: 'btn btn--icon',
            type: 'button',
            'aria-label': t('toast.dismiss'),
            on: { click: () => toast.remove() }
        }, icon('x'))
    );

    let timer;
    const pause = () => clearTimeout(timer);
    const start = () => {
        pause();
        timer = setTimeout(() => toast.remove(), DURATION[type]);
    };

    toast.addEventListener('pointerenter', pause);
    toast.addEventListener('pointerleave', start);
    toast.addEventListener('focusin', pause);
    toast.addEventListener('focusout', start);

    $('#toasts').replaceChildren(toast);
    start();
}
