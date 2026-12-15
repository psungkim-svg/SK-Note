# SoonNote v8.8.4

## Folder move behavior
- Long-press a nested folder without dragging to show a confirmation: **Yes, move** moves it one level outside its parent; **Other actions** opens the folder menu. Any child folders move with it.
- Dragging a folder onto another folder still nests it there. The flaky upward drop zone is removed. The original card follows the finger; there is no enlarged duplicate.
- Moving a folder to Trash also moves nested folders to Trash. Restoring the parent restores that folder tree. Permanent deletion removes the tree but keeps its notes without a folder.

## Deployment and safety
- Back up the phone before updating. Unzip the release and upload/replace its files in the existing GitHub repository, preserving filenames and folder structure.
- Existing folder IDs and note links are retained. Database schema is unchanged; no new SQL is required.
- Vault remains device-local and is not synced.

## Folder sync
- Before uploading this version, run only `FOLDER_COLOR_MIGRATION.sql` in the existing Supabase project's SQL editor. It adds `color` to `public.folders` if missing; it does not drop tables or remove rows. Do not run `schema.sql` on an existing project.
- Folder removals now reconcile on devices that missed the live notice. Folder names and colors sync. Existing rows begin with a blank color marker so the first upgraded device can publish its local color choices; sync the phone first.
