# SoonNote v8.8.5

## Folder move behavior
- Long-press a nested folder without dragging to show a confirmation: **Yes, move** moves it one level outside its parent; **Other actions** opens the folder menu. Any child folders move with it.
- Dragging a folder onto another folder still nests it there. The flaky upward drop zone is removed. The original card follows the finger; there is no enlarged duplicate.
- Moving a folder to Trash also moves nested folders to Trash. Restoring the parent restores that folder tree. Permanent deletion removes the tree but keeps its notes without a folder.

## Deployment and safety
- Back up the phone before updating. Unzip the release and upload/replace its files in the existing GitHub repository, preserving filenames and folder structure.
- Existing folder IDs and note links are retained. Database schema is unchanged; no new SQL is required.
- Vault remains device-local and is not synced.

## Folder sync
- The folder-color column migration was introduced in v8.8.4. If it has already been run, no further SQL is needed. If not, run only `FOLDER_COLOR_MIGRATION.sql` once in the existing project. Do not run `schema.sql` on an existing project.
- Folder removals now reconcile on devices that missed the live notice. Folder names and colors sync. Existing rows begin with a blank color marker so the first upgraded device can publish its local color choices; sync the phone first.

## Vault display and note moves
- Vault folder summaries list photos first, then notes.
- When moving regular notes into Vault, choose **Vault home (no folder)** to put them on the Vault note screen, or choose a Vault folder.
- No database or Vault migration is required for this update.
