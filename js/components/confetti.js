// Scraps of ticket paper that fall across the stage when someone wins.

import { el, prefersReducedMotion } from '../dom.js';

const COLORS = ['--rose-300', '--rose-400', '--neutral-0', '--pine-200', '--marigold-400'];
const COUNT = 48;

const between = (min, max) => min + Math.random() * (max - min);

export function dropConfetti(stage) {
    if (prefersReducedMotion()) return;

    const { width, height } = stage.getBoundingClientRect();

    for (let i = 0; i < COUNT; i++) {
        const scrap = el('span', { class: 'scrap', 'aria-hidden': 'true' });
        scrap.style.background = `var(${COLORS[i % COLORS.length]})`;
        stage.append(scrap);

        const x = between(0, width);
        const turn = between(-540, 540);
        const fall = scrap.animate([
            { transform: `translate(${x}px, -24px) rotate(0deg)` },
            { transform: `translate(${x + between(-90, 90)}px, ${height + 24}px) rotate3d(1, 0.4, 0.6, ${turn}deg)` }
        ], {
            duration: between(1800, 3200),
            delay: between(0, 500),
            easing: 'cubic-bezier(0.3, 0.1, 0.7, 0.9)',
            fill: 'both'
        });
        fall.finished.catch(() => {}).finally(() => scrap.remove());
    }
}
