# SoonNote v8.8.3

## Folder move behavior
- Long-press a nested folder without dragging to show a confirmation: **Yes, move** moves it one level outside its parent; **Other actions** opens the folder menu. Any child folders move with it.
- Dragging a folder onto another folder still nests it there. The flaky upward drop zone is removed. The original card follows the finger; there is no enlarged duplicate.
- Moving a folder to Trash also moves nested folders to Trash. Restoring the parent restores that folder tree. Permanent deletion removes the tree but keeps its notes without a folder.

## Deployment and safety
- Back up the phone before updating. Unzip the release and upload/replace its files in the existing GitHub repository, preserving filenames and folder structure.
- Existing folder IDs and note links are retained. Database schema is unchanged; no new SQL is required.
- Vault remains device-local and is not synced.
