# OrçaFácil

[🇧🇷 Português](README.md) · [🇺🇸 English](README.en.md)

> Create, present, and track professional service quotes in your browser—without relying on spreadsheets.

## Live demo

[**Open OrçaFácil**](https://lucascolemns-tech.github.io/ORCAFACIL_PROJETO/)

The app works on desktop and mobile. Select the sample quote to explore the workflow without starting from a blank page.

## What it does

OrçaFácil helps independent service providers prepare a clear proposal for each client. Enter the service, add materials or work items with quantities and prices, set the quote validity, and track its status.

The preview updates as you fill out the form. You can save quotes in the current browser, print or save them as PDFs, and prepare a message to review and send through WhatsApp.

## How to use it

1. Open the demo and select **Ver exemplo preenchido** or start a new quote.
2. Enter the client, service, line items, and commercial terms.
3. Review the total and live preview, save the quote, and update its status.
4. Print or save as PDF, or open the prefilled WhatsApp message to review and send it.

## Features

- Business name and phone, optional Pix key, and payment terms.
- Quotes with sequential numbers, configurable validity, and client details.
- Service or material line items with descriptions, quantities, unit prices, and calculated totals.
- Notes and a live quote preview.
- Automatic saving of the business profile and quotes in the browser.
- Searchable history with quote loading, status updates, and deletion.
- Manually managed statuses: draft, sent, approved, and declined.
- A WhatsApp message prepared with line items, total, validity, and the entered terms.
- Browser printing, including the “Save as PDF” option.
- Responsive desktop and mobile layout.

## Tech stack

- React 19
- TypeScript 7
- Vite 8
- Lucide React
- HTML and CSS

## Main files

- `src/App.tsx` — form, preview, history, and application behavior.
- `src/App.css` and `src/Professional.css` — visual components and responsive layout.
- `src/index.css` — global styles.
- `.github/workflows/deploy.yml` — build and GitHub Pages deployment.

## Run locally

Requires Node.js LTS compatible with the Vite version used by the project.

```bash
git clone https://github.com/lucascolemns-tech/ORCAFACIL_PROJETO.git
cd ORCAFACIL_PROJETO
npm ci
npm run dev
```

Open the local URL printed by Vite, usually <http://localhost:5173/>.

## Local checks

```bash
npm run lint
npm run build
npm run preview
```

`npm run lint` runs Oxlint. `npm run build` checks the TypeScript project and creates the production bundle.

## Data and privacy

The app has no API or database. The business profile and quotes are stored in the current browser's `localStorage`. They are not synchronized across browsers, devices, or between the local and published versions; clearing the site's browser data can erase them.

When you choose WhatsApp, OrçaFácil opens a prefilled message. You must review and send it in WhatsApp; the app does not send messages automatically. Printing uses the browser's print dialog.

This is a demo version. Avoid entering personal or confidential client information.

## Known limitations

- No user accounts, backend, synchronization, or cloud backup.
- No quote export or import.
- Status, validity, and sending are managed manually; there are no reminders or notifications.
- The history shows up to eight results at a time and has no pagination.
- The app does not process payments; Pix and payment terms only appear in the quote and message.
