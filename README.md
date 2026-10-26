# TAAC Transport Management System — Prototype

A Next.js App Router prototype for multi-school transport operations. The **basic demonstration runs without MongoDB** and uses fictional data persisted in the browser's `localStorage`. This persistence is only a local demo store; it is not a database and is not secure against browser users modifying their own data.

## Run on Windows / VS Code

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000. No `.env.local`, MongoDB, API key, or paid service is needed for the UI demo.

## Demo accounts

Choose an account card on the login screen to populate the credentials, then click **Sign in**.

| Role          | Email                          | Password       |
| ------------- | ------------------------------ | -------------- |
| Admin         | `admin@taac-demo.local`        | `Admin@123`    |
| Director      | `director@taac-demo.local`     | `Director@123` |
| Zonal Manager | `zone.manager@taac-demo.local` | `Zone@123`     |

These are fictional prototype credentials. Demo login state is stored in browser localStorage. The role switch in the application is a demonstration convenience and **not secure authorization**. Do not expose this build as a production service.

## Demo data persistence and reset

- School, vehicle, and student changes persist across navigation and page refresh in the same browser profile.
- The data mode is explicitly labelled `DEMO DATA`.
- Open **Settings → Reset demo data** to restore the original fictional school, vehicle, and student seed records. The reset requires confirmation.
- Attendance updates are stored with the student records in the demo store.
- Clearing browser site data removes the local demo changes.

## Implemented prototype behavior

- Responsive administration shell and role-specific dashboard framing.
- Login form validates the three documented demo accounts; invalid credentials show an error.
- Schools: list, search/filter, view details, and create with required-field/duplicate-code checks.
- Students: list/search, grade values from Pre-KG through Grade 12, create a student with transport assignment, and attendance status updates.
- Vehicles: list/search, create with positive-integer capacity and unique registration checks, view details, occupancy display, and operational status toggle.
- Assignments: move a student between vehicles with checks for school compatibility, vehicle availability, capacity, and existing assignment; occupancy is adjusted for both vehicles.
- Attendance: present, absent, and unmarked states; unmarked is not counted as absent; CSV export.
- CSV exports for schools, students/attendance, vehicles, assignments, staff, documents, and maintenance views where shown.
- MongoDB/Mongoose model and API foundation remains available for future integration; optional server environment keys are in `.env.example`.

## Feature audit against the provided checklist

Status definitions: **PASS** = implemented in demo UI; **PARTIAL** = some behavior exists but not the full checklist; **FAIL** = not implemented or is a static/mock view. This is a code-level audit, not a claim that every workflow passed runtime verification.

| Area                          | Status  | Notes                                                                                                                                                                                                                       |
| ----------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Schools and zones             | PARTIAL | List/search, details and create; edit/deactivate and robust zone association are incomplete.                                                                                                                                |
| Student management            | PARTIAL | Search, grades/sections, create and transport fields; edit/view detail, comprehensive filters and import are incomplete.                                                                                                    |
| Vehicle management            | PARTIAL | Create, search, capacity checks, occupancy and status toggle; edit/deactivate and complete document/service detail integration are incomplete.                                                                              |
| Routes and stops              | FAIL    | Route cards and sample stop sequences are static; route CRUD, stop reorder, and persistent vehicle association are not implemented.                                                                                         |
| Student-to-vehicle assignment | PARTIAL | Move/create assignment and capacity/school/availability checks exist in demo state; routes/stops are not validated against a persistent route model and concurrent server-side capacity enforcement is not wired to the UI. |
| Driver/conductor management   | FAIL    | Staff table is static; leave and substitute buttons are explicitly prototype-only.                                                                                                                                          |
| Daily attendance              | PARTIAL | Status controls, date selector and CSV export exist; date-specific attendance history and route/vehicle filtering are incomplete.                                                                                           |
| Daily vehicle operations      | PARTIAL | General vehicle status can be toggled; separate per-date operational records and notes are not implemented.                                                                                                                 |
| Vehicle documents             | FAIL    | Sample document table is static; metadata CRUD and real uploads are not implemented.                                                                                                                                        |
| Maintenance                   | FAIL    | Sample service table is static; service-record CRUD is not implemented.                                                                                                                                                     |
| Dashboards/reports            | PARTIAL | Dashboard uses some current demo-state counts; several figures/charts and module summaries remain seeded/static, and reports are not fully filterable.                                                                      |
| Demo authentication           | PARTIAL | Three local demo accounts and persistent browser session are implemented; this is client-side prototype auth, not security-grade authentication.                                                                            |
| Role permissions              | PARTIAL | Director UI is read-only in key handlers; role switch and browser storage can be manipulated, and server-enforced zone restrictions are not connected to the UI.                                                            |
| Local persistence/reset       | PASS    | Schools, vehicles and students persist in localStorage; Settings has a confirmation-protected reset to seed state.                                                                                                          |
| MongoDB readiness             | PARTIAL | Models, optional env configuration, seed script, and some protected APIs exist. The current UI uses local demo storage and is not connected to MongoDB.                                                                     |
| File uploads / GPS            | FAIL    | Not implemented; document upload metadata must not be represented as a real upload. Live GPS is out of scope for this prototype.                                                                                            |

## MongoDB integration later

1. Set `DATA_MODE=mongodb` and configure `MONGODB_URI` and a strong `AUTH_SECRET` in `.env.local` for a future server-backed version.
2. Review `lib/db.ts`, `lib/models.ts`, `lib/auth.ts`, `app/api/**`, and `scripts/seed.ts`.
3. Connect each UI action to the matching API/repository, replace localStorage reads/writes with a provider/repository interface, and add loading/error handling.
4. Complete missing CRUD APIs and enforce authentication, role, school, and zone scope on every server request. Remove the demo role switch for production.
5. Run integration and end-to-end tests against a staging MongoDB Atlas database before deploying.

The current UI does not display a fake MongoDB-connected status. Setting environment variables alone will not connect the current UI to MongoDB.

## Checks

```bash
npm run typecheck
npm test
npm run build
```

These commands are documented for local verification. Results should only be treated as passing when actually run in the target environment. Automated tests in `tests/rules.test.ts` cover core helper functions including capacity, availability, school compatibility, attendance summary, and document expiry.

## Deployment caution

This is an interview prototype, not production-certified software. Before deployment beyond a controlled demo, replace local demo authentication, implement server-enforced authorization and scope filtering, complete CRUD/data persistence, protect document storage, add audit logging/rate limiting, and run end-to-end security and business-rule tests.

## Version 3 workspace

Open `/v3` from the **Open Version 3** button in the existing dashboard. The V3 workspace adds student class/section filters; independent pickup and drop assignments; route-number eligibility checks; vehicle assignment actions; daily Operational/Breakdown/Maintenance status; editable route, staff, document-metadata and maintenance records. V3 records persist in browser localStorage (`taac-v3-data`) and mirror student/vehicle summaries to the existing demo key (`taac-demo-data`) so the existing dashboard reflects common student/vehicle changes. No MongoDB connection is needed for this demo.

Demo limitations: localStorage is browser-local and is not secure authentication or a shared database. The document form stores metadata and a filename only; it does not upload file bytes. Route/vehicle changes do not yet include a full reassignment wizard. The original V2 modules are preserved. See `FEATURE_AUDIT.md` for scope and test limitations.

## Unified navigation update

Transport management features are now rendered within the original TAAC dashboard shell and sidebar. The old `/v3` route redirects to the main dashboard; there is no separate version-switch workflow. The integrated transport modules include Students, Vehicles, Assignments, Live Operations, Routes, Staff, Documents, and Maintenance. See `UNIFICATION_NOTES.md` for verification status and limitations.
