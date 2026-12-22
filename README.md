# alacrium-invoices

Ledgerline's invoices screen (`@alacrium/fe-invoices`).

- Exports `render(container, props) => cleanup` from `src/index.ts`.
- Imports shared `request` and `filters` from `@alacrium/fe-sdk` via browser import maps (listed in `devDependencies`, never bundled).
- Uses `fe.json` to point at `github:Alacrium-Technologies/alacrium-platform`.
- Workflow: `fe dev` (same build server path as prod), `fe check`, `fe publish` (source only), `fe preview`, `fe activate`.
