# Draw Winner

A web app for drawing random winners from an employee list, in English and Arabic. It runs entirely in the browser: the list is never uploaded.

## Run it

The app uses JavaScript modules, so it needs a local web server. Opening `index.html` directly from disk will not work.

```bash
# Python
python -m http.server 8000

# or Node.js
npx http-server -p 8000
```

Then open http://localhost:8000. There is nothing to install or build.

The spreadsheet reader (SheetJS) loads from a CDN, so the computer needs an internet connection when the page opens.

## Use it

1. **Load the list.** On the Draw page, choose an Excel or CSV file, or drop it anywhere in the window. `sample_employees.xlsx` is included for trying it out.
2. **Present.** Press "Present full screen" to fill a projector with the ticket and the draw button. Press Esc to leave.
3. **Draw.** Press "Draw a winner". Each winner is removed from the draw, so nobody wins twice.
4. **Export.** Press "Export winners" to download an Excel file with the winners in the order drawn.

The Winners page lists everyone drawn so far. The Employees page lists the whole list with each person's status. Both can be searched in either language and sorted.

Nothing is saved between visits. Export the winners before closing or refreshing the page; the browser will warn you if you have not.

## The employee file

The first sheet needs these three columns, in any order:

| Column | Also accepted |
|--------|---------------|
| `Employee ID` | `ID`, `id` |
| `English Name` | `Name_EN`, `nameEn` |
| `Arabic Name` | `Name_AR`, `nameAr` |

Files can be `.xlsx`, `.xls` or `.csv`, up to 10 MB. Rows that are missing a value or repeat an ID are skipped, and the app tells you how many.

## How winners are chosen

Winners are picked with the browser's cryptographic random number generator (`crypto.getRandomValues`). The names that flick past during a draw are only for show: the winner is chosen after they stop.

## Project structure

```
index.html              Page structure
css/
  tokens.css            Colours, type, spacing and other design tokens
  base.css              Fonts, reset, element defaults
  components.css        Buttons, tables, dialogs, toasts
  layout.css            Sidebar, top bar, pages, print
  draw.css              Stage, ticket, draw summary
js/
  app.js                Connects the draw logic to the interface
  router.js             Draw, Winners and Employees pages
  i18n.js               English and Arabic text
  dom.js                Small DOM helpers
  views/                One module per area of the interface
  components/           Data table, dialog, toast, confetti
assets/                 Fonts and icons
data-manager.js         Employees, winners and the random draw
excel-reader.js         Reading and writing spreadsheets
validation.js           File and column checks
tests/                  Unit tests
```

The design system is described in [DESIGN.md](DESIGN.md).

## Tests

```bash
node --test
```

## Troubleshooting

| Problem | What to do |
|---------|------------|
| The page loads but nothing responds | Open it through a web server, not directly from disk |
| "The spreadsheet reader did not load" | Check the internet connection and refresh |
| "Missing columns" | Put the three column names above in the first row of the first sheet |
| Arabic names look wrong from a CSV | Save the file as "CSV UTF-8" or as `.xlsx` |

## Credits

[SheetJS](https://sheetjs.com) reads and writes spreadsheets. [Readex Pro](https://github.com/ThomasJockin/readexpro) is used under the SIL Open Font License. Icons are from [Lucide](https://lucide.dev), ISC License.

This project is free to use for personal and commercial purposes.
