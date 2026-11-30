# Radio ADIF 0.4.0

2026-11-30: the log page supports ADI import with a preview and explicit confirmation, duplicate/error skipping, and full-account export. QSL flags are metadata and never send a card. ADX is not supported.

Files use UTC and MHz under [ADIF 3.1.8](https://www.adif.org/318/ADIF_318.htm); logs retain Beijing time including seconds. Chinese station text and notes round-trip through an application extension that third-party loggers may ignore. Unsupported fields are disclosed in preview. Import is limited to 512 KiB / 500 records and export to 10,000 contacts; larger exports fail explicitly rather than truncate.

Preview tokens bind the account, callsign, file and approved records for 15 minutes. Imports serialize per radio profile and recheck duplicates in a transaction. The API preserves authentication and CSRF requirements. No schema, dependency or environment changes are needed.

Verification uses isolated Fastify/PGlite fixtures for account isolation, tampered/expired preview, duplicate handling, transaction rollback and UTC conversion. Local browser validation covered preview, checkbox confirmation, repeat import and a downloaded ADI round-trip. No production contacts were imported for testing.

Deploy `server/src/index.js`, `radio-adif.js` and `radio-qso.js` with the frontend through the authorized full-deployment path, backing up the existing source and restarting `yuashie-api`. The coordinated calendar change also requires `selection-calendar.js`. Do not use the limited frontend key to write backend files. Production publication is verified separately from these local checks.
