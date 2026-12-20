# Design system

Draw Winner is run by one person on a laptop while a room watches a projector. Two things follow from that: the winner's name has to be readable from the back row, and the controls around it have to stay quiet.

## The idea

Every employee is a raffle ticket. The same ticket is the empty state (a blank ticket that takes the list), the drum (names flick past on it), and the result (the stub tears off along the perforation). It is the only expressive element in the app. Everything else is plain, familiar interface.

## Colour

All values live in `css/tokens.css`. Components use the semantic tokens; only the semantic tokens use the primitives.

| Role | Token | Value |
|------|-------|-------|
| Stage | `--surface-stage` | `#0a3a2d` pine |
| Ticket | `--surface-ticket` | `#ffb3bf` rose |
| Action, selection, focus | `--action` | `#13614b` pine |
| Page and panels | `--surface-page`, `--surface` | `#f3f6f4`, `#ffffff` |
| Text | `--text`, `--text-muted` | `#0e241c`, `#465a51` |
| Control borders | `--line-control` | `#71867c` |
| Status | `--success`, `--warning`, `--danger`, `--info` | each with a `-surface` pair |

Rose means "ticket" or "winner" and is not used for anything else. Status always comes with an icon or words, never colour alone.

## Type

Readex Pro for everything, self-hosted in `assets/fonts`. It was chosen because one family draws both Latin and Arabic, so a winner's two names match in weight and size.

Sizes run 13, 14, 16, 18, 22, 28px, plus the name on the ticket. That name scales to its longest line (`--chars`, set in `js/views/draw-view.js`) up to 80px, or 144px when presenting.

## Space, shape, depth

- Spacing is on a 4px base: `--space-1` to `--space-12`.
- Radius: 6px small parts, 10px controls, 16px panels, 20px ticket.
- Shadows are only for things that float: dialogs and toasts. Panels use a border.

## Layout

| Width | Navigation | Ticket | Tables |
|-------|------------|--------|--------|
| Under 640px | Bottom bar | Stub below | Rows stack; sort with a select |
| 640 to 1023px | Bottom bar | Stub beside | Full table |
| 1024px and up | Sidebar | Stub beside | Full table |

Use logical properties (`inline-start`, not `left`) so Arabic mirrors without extra rules. Where a property has no logical form, such as `transform-origin`, add a `[dir="rtl"]` override next to it.

## Components

| Component | Where |
|-----------|-------|
| Button: `primary`, `secondary`, `danger`, `danger-quiet`, `stage`, `icon` | `css/components.css` |
| Segmented control, field, panel, meter, status, empty state | `css/components.css` |
| Data table with search, filter, sort and paging | `js/components/data-table.js`, `table-query.js` |
| Confirm dialog | `js/components/confirm-dialog.js` |
| Toast | `js/components/toast.js` |
| Ticket, stage, confetti | `css/draw.css`, `js/components/confetti.js` |
| Icons (Lucide) | `assets/icons.svg`, through `icon()` in `js/dom.js` |

## Motion

The draw is the one staged moment: names slow to a stop over 1.8 seconds, the stub tears, paper falls. Everything else is a short state change (140 to 220ms). With reduced motion turned on, names do not flick past and there is no confetti.

## Words

Sentence case, plain verbs. A button says what it does and keeps that name afterwards: "Export winners" leads to "Winners exported". Errors say what went wrong and what to do next. Every message exists in English and Arabic in `js/i18n.js`, and a test fails if one is missing.

## Rules worth keeping

- Draw a winner is the only prominent button on the stage.
- Ask before anything that loses winners: reset, or loading another list.
- Names and IDs come from an uploaded file. Set them as text, never as HTML.
