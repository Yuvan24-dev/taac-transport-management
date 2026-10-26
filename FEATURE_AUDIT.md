# TAAC Transport V3 — implementation and test audit

## Version 3 additions

- Added `/v3` workspace and a link from the existing dashboard; retained the existing V2 dashboard and login.
- Added searchable student table with school, class and section filters, reset controls, counts, and separate pickup/drop route, vehicle and stop columns.
- Added student create/edit fields for class, section, transport requirement, pickup route/vehicle/stop, and drop route/vehicle/stop. Students may have no transport requirement.
- Added independent pickup/drop assignment workflow, route/vehicle compatibility checks, school checks, operational availability checks, capacity checks, unassign action, and current assignment listing.
- Added human-readable route numbers and duplicate-number validation; routes support school/zone and stop lists.
- Added vehicle table with eligible routes, occupancy estimate, assigned staff and assign-student action.
- Added daily operational status selector with Operational, Breakdown and Maintenance; existing assignments are retained when a vehicle becomes unavailable.
- Added functional demo CRUD for staff records, vehicle document metadata and maintenance records; maintenance status updates can mark a vehicle unavailable.
- V3 state is persisted to localStorage. Common student and vehicle summaries are mirrored to the V2 demo data key for continuity.
- No new package dependencies were added.

## Acceptance status

| Group | Status | Notes |
|---|---|---|
| Student filters and class/section separation | Implemented in V3 UI | Supports Pre-KG, LKG, UKG and Grades 1–12, plus custom values already in data. |
| Pickup/drop separation | Implemented in V3 demo workflow | Separate route, vehicle and stop fields; save handlers preserve the opposite assignment. |
| Route number uniqueness and compatibility | Partial | Route numbers are unique across the demo workspace; route and vehicle must match school and eligibility when assigning. Full route-change impact wizard is not implemented. |
| Vehicle-driven student assignment | Partial | Vehicle table offers Assign student and assignment form filters by route/school/availability/capacity. Full explicit reassignment wizard is not implemented. |
| Daily vehicle operations | Implemented in V3 demo workflow | Daily status persists separately from general status; confirmation is shown for unavailable states. A complete dated history/audit trail is not implemented. |
| Staff management | Partial | Add/edit, unique staff code and availability fields work. Driver/conductor assignment, leave substitution workflow and licence validation are incomplete. |
| Documents | Partial | Add/edit metadata and expiry-derived Valid/Expiring Soon/Expired/Missing states. File bytes are not uploaded or persisted; file field is filename metadata only. |
| Maintenance | Partial | Add/edit records, status, date, cost, summary totals; service workflow does not automatically restore a vehicle to operational. Advanced transition validation/history is incomplete. |
| Shared persistence | Partial | LocalStorage persistence and summary mirroring are present. V3 and V2 do not yet share a single normalized domain store; not every legacy screen consumes all V3 data. |
| Role restrictions | Partial | Director controls are mostly read-only and zonal views filter Central Zone in V3. This remains client-side demo access control, not secure authorization. |
| MongoDB / API | Not integrated into UI | Existing API/model scaffolding remains; the demo works without MongoDB. |

## Verification performed

- Source and existing project structure inspected before changes.
- Existing V2 dashboard preserved; V3 route and dashboard entry added.
- No package dependencies added.
- **TypeScript check, lint, automated tests, and production build were not run successfully in this environment** because project dependencies are not installed. Do not treat the application as production-ready until those commands pass locally.
- End-to-end browser automation was not available, so acceptance behavior has not been fully verified in a browser.

## Run locally

```bash
npm install
npm run dev
```

Sign in using the demo credentials listed in README, then choose **Open Version 3**. V3 changes are browser-local. To reset V3 demo data, clear the `taac-v3-data` localStorage key in browser developer tools; this does not remove the V2 login session.
