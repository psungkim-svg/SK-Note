# SoonNote v8.7.12

## What changed
- Reworked the main-screen trash entry (⋮ → Trash) to use the folder-style list with restore/delete actions, a 30-day notice, and remaining days on each item.
- Removed the trash shortcut from folder-detail headers.
- Added long-press drag-and-drop to nest existing My Folders folders safely.
- Added independent Vault note sorting and manual drag order.
- Unified Vault photo/file actions: no row kebab; long-press opens Rename / Move / Delete / Cancel.

## Safety / deployment
- Normal note/folder data stays local-first; Vault remains device-local and is not synced.
- Existing database schema is unchanged. Do not drop/recreate tables; no new SQL is required.
- Back up on the phone and PC before updating. Unzip the release and upload/replace its files in the existing GitHub repository, preserving file names and directory structure.
