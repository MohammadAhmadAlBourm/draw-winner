// Asks before something that cannot be undone. Built on <dialog>, which handles
// the focus trap, the Escape key and returning focus.

import { el } from '../dom.js';
import { t } from '../i18n.js';

/** Resolves to true only when the confirm button is pressed. */
export function confirmDialog({ title, body, confirm }) {
    return new Promise((resolve) => {
        const dialog = el('dialog', {
            class: 'dialog',
            'aria-labelledby': 'dialogTitle',
            'aria-describedby': 'dialogBody'
        },
            el('h2', { id: 'dialogTitle', text: title }),
            el('p', { id: 'dialogBody', text: body }),
            el('form', { class: 'dialog__actions', method: 'dialog' },
                el('button', { class: 'btn btn--secondary', value: 'cancel', autofocus: true, text: t('dialog.cancel') }),
                el('button', { class: 'btn btn--danger', value: 'confirm', text: confirm })
            )
        );

        dialog.addEventListener('close', () => {
            dialog.remove();
            resolve(dialog.returnValue === 'confirm');
        });

        document.body.append(dialog);
        dialog.showModal();
    });
}
