SoonNote v9.0 — Static PWA release and deployment guide
Release date: 2026-12-01
APP_VER / Service Worker VERSION: 9.0
CSP inline-script SHA-256: sha256-DQPwWA2xU8uHjcThY3Pd+V5b7iBXorNOUW+6PY6O8I0=

This is a separate v9.0 working copy. The v8.3 baseline at /home/user/soonnote_v8.3_baseline/ remains untouched.

v9.0 RELEASE NOTES

Home
- Home filters: All notes, Recent, and Checklists. Recent sorts by last edit and has no age cutoff; Checklists shows checklist items only.
- Home sort choices: Color, Last edited, Date created, Title, and Manual. Recent always uses Last edited.
- Start-screen settings now include Recent and Checklists while preserving All, Notes, and Folders.

Folders
- Folder-list sort choices: Recent activity, Color, and Title. Recent activity uses the latest updatedAt among non-deleted notes inside each folder; folders with no active notes fall back to folder creation time.
- Notes inside a folder can be sorted by Recent, Color, or Title.
- The legacy folder sort value "count" migrates to "recent" once. Folder/note IDs and folder contents are preserved.

Vault
- Each Vault note can be categorized as Identity, Insurance, Vehicle, or Other. New and previously uncategorized notes default to Other; existing folders, notes, items, and IDs are preserved.
- While locked, only the four category note counts are shown. Counts are unencrypted local-device metadata and may be visible to someone inspecting app storage. They are not included in backup files. Note titles, text, folder names, and photo URIs are not included in that metadata.
- PBKDF2-SHA-256 now derives separate Vault verifier and AES-key material. Existing encrypted Vault data is migrated only after a successful password check; failed writes do not replace the prior ciphertext.
- A page reload or app restart always requires the Vault password, even when the auto-lock deadline has not elapsed. The 1/5/15/30-minute timer applies while the page remains open. Vault data does not sync between devices.

Backups and quota handling
- Autosnapshot change detection now covers normal notes, folders, photo references, and Vault ciphertext. sk.snapSig stores a fixed-length, non-cryptographic change-detection digest, not note plaintext.
- Scheduled snapshots have a five-minute floor; forced saves when the app is hidden/closed can occur sooner. Retention targets the newest 8, one per day for the last 7 days, and one per week for the previous 4 weeks. Storage pressure may reduce older copies first.
- A Vault backup contains ciphertext only; the category-count metadata is excluded. Normal notes, folders, and photo references are in the backup file as plaintext; photo files are not included.
- Automatic backups stay on this device. Use Settings → Share backup file to keep an external copy. Restoring a Vault requires the password used when that snapshot was created.

IMPORTANT FOR EXISTING VAULTS
- The first successful password entry after upgrading migrates the existing encrypted Vault to the new authentication/encryption format. Export a separate backup file before upgrading important data and keep the Vault password separately.
- The previous v8.3 implementation temporarily stored unlocked-session key material in device storage. v9.0 deletes that session and requires fresh authentication after reload/restart. Re-encryption cannot recall any session material that may already have been copied or observed.
- If authentication is missing or the existing password fails, do not overwrite the Vault with a new password. Preserve the old ciphertext and use a valid backup if recovery is needed. A forgotten Vault password cannot be recovered.

DEPLOYMENT
1. Copy the runtime files below directly into an HTTPS hosting document root. Preserve relative paths and capitalization. No build step or server process is required.
2. Cloudflare Pages can use _headers. For other hosts, configure the HTTP headers listed in DEPLOYMENT_HEADERS.txt. GitHub Pages does not interpret Cloudflare's _headers format.
3. Serve index.html, sw.js, and manifest.webmanifest with Cache-Control: no-cache so the service worker can discover updates.
4. After deployment, confirm v9.0 in Settings and test with synthetic data. Before replacing repository files, verify the hosting provider's connected repository, branch, and Root Directory.

RUNTIME DEPLOY FILES (9)
index.html
sw.js
manifest.webmanifest
_headers
.well-known/assetlinks.json
vendor/supabase.min.js
icons/icon-192.png
icons/icon-512.png
icons/icon-maskable-512.png

index.html loads vendor/supabase.min.js; do not substitute a same-named copy. Keep icons/, vendor/, and .well-known/ paths unchanged. Any change to the inline script requires recalculating the CSP SHA-256 in index.html, both _headers policies, and DEPLOYMENT_HEADERS.txt.

CHECKSUMS
Run from this package directory:
  sha256sum -c SHA256SUMS.txt
The manifest covers the 9 runtime deploy files. See TEST_LOG_KO.md for the actual v9.0 verification status. Historical results for earlier versions do not validate v9.0.
