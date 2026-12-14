# SoonNote v8.8.1

## Fixes
- Stabilized the visible **Move outside the parent** drop area so it no longer flickers or moves away when the finger hovers over it. Hit detection uses the full, fixed area.
- Renamed the Korean target to **상위 폴더 밖으로 이동** and made the one-level-out transition more visible and smooth.
- Existing folder descendants still move together; folder IDs and note links stay unchanged.

## Deployment and safety
- Back up the phone before updating. Unzip the release and upload/replace its files in the existing GitHub repository, preserving filenames and folder structure.
- The database schema is unchanged. Do not drop/recreate tables; no new SQL is required.
- Vault remains device-local and is not synced.
