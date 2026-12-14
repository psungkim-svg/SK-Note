# SoonNote v8.8

## What changed
- App-wide interaction motion is softer; folder cards lift visibly after a long press, follow the finger, highlight drop targets and ease into their new positions.
- To nest a folder: hold it, then drop it on the destination folder. To pull a child folder out one level: hold it and drop it on the visible **Move one level up** area. Its descendants move along with it.
- Reduced-motion accessibility settings are respected.

## Safety / deployment
- Folder moves retain existing folder IDs and note links.
- Existing database schema is unchanged. Do not drop/recreate tables; no new SQL is required.
- Back up the phone before updating. Unzip the release and upload/replace its files in the existing GitHub repository, preserving file names and directory structure.
- Vault remains device-local and is not synced.
