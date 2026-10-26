# Unified application integration notes

The transport management modules have been mounted inside the original TAAC application shell. The original sidebar, top header, role selector, and dashboard remain the primary shell. The former `/v3` entry point redirects to `/` and no longer presents a second dashboard.

## Integrated navigation

- Students → class/section filtering and independent pickup/drop assignment data
- Vehicles → route eligibility and occupancy view
- Assignments → pickup/drop assignment workflow
- Live operations → daily Operational / Breakdown / Maintenance status
- Routes & stops → route number and stop management
- Staff & schedules → staff records
- Documents → document metadata and expiry status
- Maintenance → maintenance records and status workflow

The enhanced modules use browser local storage for the demo and do not require MongoDB. The legacy dashboard's original data structures still coexist for some legacy-only panels; full normalization of every old field into the enhanced model remains a limitation. Document files are metadata-only (selected filename), not uploaded to a server. Demo role checks are not production-grade authorization.

## Verification

Source integration and archive creation were checked. Automated TypeScript/lint/test/build checks have not been verified in this environment because dependencies are not installed; run `npm install`, `npm run typecheck`, `npm test`, and `npm run build` locally before treating the prototype as production-ready.
