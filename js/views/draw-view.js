// The stage: loading a list, drawing a ticket, revealing the winner, presenting full screen.

import { $, el, icon, isolated, prefersReducedMotion, wait } from '../dom.js';
import { t, namesOf } from '../i18n.js';
import { dropConfetti } from '../components/confetti.js';
import { clearToasts } from '../components/toast.js';

const LATEST_COUNT = 5;
const ROLL_DURATION = 1800;

/** Length of the longest line when a name is set on up to two balanced lines. */
function lineLength(text) {
    if (text.length <= 12) return Math.max(text.length, 8);
    const longestWord = Math.max(...text.split(/\s+/).map((word) => word.length));
    return Math.max(longestWord, Math.ceil(text.length / 2) + 2);
}

export class DrawView {
    constructor() {
        this.stage = $('#stage');
        this.uploadTicket = $('#uploadTicket');
        this.ticket = $('#drawTicket');
        this.drawButton = $('#drawButton');
        this.presentButton = $('#presentButton');

        this.presentButton.addEventListener('click', () => this.present());
        $('#exitPresentButton').addEventListener('click', () => this.stopPresenting());
        document.addEventListener('fullscreenchange', () => {
            if (!document.fullscreenElement) this.stopPresenting();
        });
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') this.stopPresenting();
        });
    }

    render(state) {
        this.state = state;
        const hasList = state.total > 0;

        this.stage.classList.toggle('stage--fill', !hasList);
        this.uploadTicket.hidden = hasList;
        this.ticket.hidden = !hasList;
        this.drawButton.hidden = !hasList;
        $('#stageStatus').hidden = !hasList;
        $('#summary').hidden = !hasList;

        this.renderUpload(state);
        if (!hasList) return;

        if (!state.isDrawing) this.renderTicket(state);
        this.renderButton(state);
        this.renderSummary(state);
        this.renderLatest(state.winners);
    }

    renderUpload({ isLoading, uploadError }) {
        this.uploadTicket.setAttribute('aria-busy', String(isLoading));
        $('#uploadLabel').textContent = t(isLoading ? 'upload.reading' : 'upload.choose');
        $('#uploadError').replaceChildren(
            ...(uploadError ? [el('p', { class: 'ticket__error' }, icon('circle-alert'), uploadError)] : [])
        );
    }

    renderTicket({ winners, fileName }) {
        const winner = winners.at(-1);
        this.ticket.classList.toggle('ticket--torn', Boolean(winner));

        if (winner) {
            this.printEmployee(winner);
            $('#ticketOrder').textContent = winners.length;
        } else {
            this.printName({ text: t('stage.ready') }, { text: fileName });
            $('#ticketOrder').textContent = 1;
            $('#ticketId').replaceChildren();
        }
    }

    printEmployee(employee) {
        this.printName(...namesOf(employee));
        $('#ticketId').replaceChildren(isolated(employee.id, 'en'));
    }

    printName(first, second) {
        const name = $('#ticketName');
        name.textContent = first.text;
        name.style.setProperty('--chars', lineLength(first.text));
        $('#ticketSecond').replaceChildren(isolated(second.text, second.lang));
    }

    renderButton({ isDrawing, remaining, total }) {
        const finished = remaining === 0 && !isDrawing;

        // While drawing the button stays focusable, so keyboard users keep their place.
        this.drawButton.disabled = finished;
        this.drawButton.setAttribute('aria-disabled', String(isDrawing));
        this.drawButton.textContent = t(isDrawing ? 'stage.drawing' : 'stage.draw');

        $('#stageStatus').textContent = finished
            ? t('stage.finished')
            : t('stage.left', { count: remaining, total });
    }

    renderSummary({ total, remaining, winners, fileName, skipped }) {
        $('#totalEmployees').textContent = total;
        $('#remainingEmployees').textContent = remaining;
        $('#totalWinners').textContent = winners.length;

        const meter = $('#drawMeter');
        meter.style.setProperty('--share', winners.length / total);
        meter.setAttribute('aria-label', t('summary.progress', { winners: winners.length, total }));

        $('#fileName').textContent = fileName;
        $('#fileDetail').textContent = skipped > 0
            ? t('list.skipped', { count: skipped })
            : t('list.loaded', { count: total });
    }

    renderLatest(winners) {
        const latest = winners
            .map((winner, index) => ({ winner, order: index + 1 }))
            .slice(-LATEST_COUNT)
            .reverse();

        $('#latestWinners').replaceChildren(...latest.map(({ winner, order }) => {
            const [name] = namesOf(winner);
            return el('li', { value: order },
                el('span', { class: 'latest__order', text: order }),
                el('span', { class: 'latest__name' }, isolated(name.text, name.lang)),
                el('span', { class: 'latest__id' }, isolated(winner.id, 'en'))
            );
        }));
        $('#latestWinners').hidden = latest.length === 0;
        $('#latestEmpty').hidden = latest.length > 0;
        $('#seeAllWinners').hidden = winners.length <= LATEST_COUNT;
    }

    /** Flicks through names in the pool, slowing down. Only for show: the winner is drawn afterwards. */
    async roll(pool, order) {
        this.ticket.classList.remove('ticket--torn', 'ticket--landing');
        $('#ticketOrder').textContent = order;

        if (prefersReducedMotion()) {
            this.printName({ text: t('stage.drawing') }, { text: '' });
            $('#ticketId').replaceChildren();
            await wait(ROLL_DURATION);
            return;
        }

        let elapsed = 0;
        let pause = 70;
        while (elapsed < ROLL_DURATION) {
            this.printEmployee(pool[Math.floor(Math.random() * pool.length)]);
            await wait(pause);
            elapsed += pause;
            pause *= 1.12;
        }
    }

    /** Celebrates the winner that render() has just printed on the ticket. */
    reveal(winner, order) {
        this.ticket.classList.add('ticket--landing');
        setTimeout(() => this.ticket.classList.remove('ticket--landing'), 800);
        dropConfetti(this.stage);

        $('#stageAnnouncer').textContent = t('stage.announce', {
            order,
            name: namesOf(winner)[0].text,
            id: winner.id
        });
    }

    clearAnnouncement() {
        $('#stageAnnouncer').textContent = '';
    }

    /** The page behind the stage cannot be reached while presenting. */
    setPresenting(presenting) {
        document.body.classList.toggle('is-presenting', presenting);
        for (const selector of ['.skip-link', '#sidebar', '#topbar', '#summary']) {
            $(selector).inert = presenting;
        }
    }

    present() {
        this.setPresenting(true);
        clearToasts();
        this.drawButton.focus();
        // Browsers that refuse full screen still get the stage filling the window.
        document.documentElement.requestFullscreen?.().catch(() => {});
    }

    stopPresenting() {
        if (!document.body.classList.contains('is-presenting')) return;
        this.setPresenting(false);
        if (document.fullscreenElement) document.exitFullscreen();
        this.presentButton.focus();
    }

    get isPresenting() {
        return document.body.classList.contains('is-presenting');
    }

    /** A list can be dropped anywhere in the window, so a near miss never navigates away from the draw. */
    setupDragAndDrop(onFile) {
        const highlight = (active) => this.uploadTicket.classList.toggle('is-dragging', active);

        addEventListener('dragover', (event) => {
            event.preventDefault();
            highlight(true);
        });
        addEventListener('dragleave', (event) => {
            if (!event.relatedTarget) highlight(false);
        });
        addEventListener('drop', (event) => {
            event.preventDefault();
            highlight(false);
            const [file] = event.dataTransfer.files;
            if (file) onFile(file);
        });
    }
}
