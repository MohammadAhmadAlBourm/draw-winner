// Small DOM helpers. Text is always set as text, never parsed as HTML,
// because names and IDs come from an uploaded file.

const SVG = 'http://www.w3.org/2000/svg';

export const $ = (selector, root = document) => root.querySelector(selector);

/**
 * Creates an element. `props` sets attributes; `class`, `text`, `on` (listeners)
 * and boolean values are handled specially. Children may be nodes or strings.
 */
export function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);

    for (const [name, value] of Object.entries(props)) {
        if (value === null || value === undefined || value === false) continue;
        if (name === 'class') node.className = value;
        else if (name === 'text') node.textContent = value;
        else if (name === 'on') {
            for (const [event, handler] of Object.entries(value)) node.addEventListener(event, handler);
        } else node.setAttribute(name, value === true ? '' : value);
    }

    node.append(...children.filter((child) => child !== null && child !== undefined));
    return node;
}

export function icon(name, modifier = '') {
    const svg = document.createElementNS(SVG, 'svg');
    svg.setAttribute('class', `icon ${modifier}`.trim());
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS(SVG, 'use');
    use.setAttribute('href', `assets/icons.svg#${name}`);
    svg.append(use);
    return svg;
}

/** A name or ID in its own language and direction, whatever surrounds it. */
export function isolated(text, lang) {
    return el('bdi', { lang, text });
}

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
