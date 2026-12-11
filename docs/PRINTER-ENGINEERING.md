# SEIF ID STUDIO — Printer engineering plan

## Product lock
- Supported printer: **HiTi S420 only**.
- Supported media profile: **HiTi P-100 only** until another stock is explicitly qualified for this exact printer.
- Other printers and generic Windows print targets are not supported product targets.
- A browser print dialog cannot reliably prove which physical printer received a job. Production printing therefore requires a Windows desktop bridge that validates the connected device before accepting a job.

## Verified P-100 dimensions
- Physical sheet: **101 × 178 mm** (4 × 7 in), including the perforated side sections.
- Maximum printing area: **101 × 153 mm** (4 × 6 in).
- These are separate coordinate spaces. The printable rectangle must never be treated as the whole physical sheet.
- The exact printable-area origin, feed direction, perforation geometry and driver offsets are not yet verified. Do not guess or center the rectangle by assumption.

## Current safety state
- The S420-only profile is installed in `printer-profile.js`.
- JPG/PNG production export and print actions are intentionally locked.
- The existing sheet preview is provisional legacy geometry, not a calibrated 1:1 P-100 proof. It must not be used to approve a real print.
- Do not unlock production until the native bridge and calibration checks below pass.

## Required implementation sequence
1. **Physical media coordinate engine:** model 101 × 178 mm stock and a separate 101 × 153 mm printable rectangle, including measured X/Y origin and feed orientation.
2. **S420 device handshake:** Windows bridge reports exact model, driver identity, media and device readiness; reject every other model.
3. **1:1 proof mode:** ruler, millimetre grid, calibration marks and measured output correction. Screen zoom may change display size, never document geometry.
4. **Single-sheet preflight:** reject out-of-bounds, perforation overlap, clipping, unsupported media, missing driver, and any partial job.
5. **Print pipeline:** fixed page size, no fit-to-page, no shrink/expand, no borderless assumption, one controlled job with returned status.
6. **Acceptance test:** print a calibration target, measure physical dimensions and offsets with a ruler, repeat after driver/media changes, then unlock only the verified profile.

## Features worth adding beyond the classic IDesiree workflow
- **ID compliance assistant:** country/document templates with source, revision date and required head/eye/chin proportions; mark unverified templates clearly.
- **Face geometry guides:** eye-line, crown, chin, shoulder and head-height guides with numeric measurements.
- **Photo quality gate:** detect blur, low resolution, glare, shadows, overexposure, closed eyes and unsuitable background before layout.
- **Batch intake:** import a folder, assign each person a job, apply a template, and produce a review queue without mixing identities.
- **Background replacement with edge inspection:** remove background, inspect hair/ear edges at high zoom, and preserve a reversible original.
- **Retouch history:** non-destructive edits, before/after comparison and one-click restore.
- **Print job ledger:** save the exact template, image count, media profile, calibration revision, date and outcome for reprints.
- **Paper-saving optimizer:** calculate the best valid arrangement while respecting cut gaps and verified printable boundaries.
- **Operator checklist:** warnings for wrong media, unverified driver, calibration expiry and low-quality source images.

## Release rule
No feature is considered print-ready merely because it looks correct in the browser. It must pass geometry tests and a measured physical S420/P-100 print test.
