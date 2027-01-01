# SoonNote v8.8.33

- Added 30-minute and 1-hour options to Vault auto-lock settings in both Settings and the Vault screen.
- Kept the selected duration valid through settings migration, validation, persistence, and timer setup.

# SoonNote v8.8.32

- Slightly shortened grid-view note cards while retaining the four-line clamp, preventing the top of a fifth line from showing across home, folder, and Vault notes.

# SoonNote v8.8.31

- Grid-view note previews now show up to four lines instead of three across home, folder, and Vault notes; card height was increased to fit the additional line.

# SoonNote v8.8.30

- Grid cards keep their current title text size while the title band is slightly shorter. Preview text is one point smaller with tighter line spacing; card height is reduced to match.
- List view title text and row height are scaled to 70% across the home list, folder lists, and Vault notes.

# SoonNote v8.8.29

- Pinned notes now sort ahead of every other note on the first-screen list, regardless of sort mode, date, color, or note type. Unpinning removes the priority immediately.

# SoonNote v8.8.28

- Extended the folder KB size and three-dot actions to nested My Folder rows and Vault folder lists.
- Vault folder move now lets users choose another Vault folder or transfer to My Folders. Normal-folder move retains the exact “Vault로 이동” destination label.
- Kept the prior folder-set spacing and approved separator/icon/title offsets unchanged.

# SoonNote v8.8.27

- Reverted the unintended extra spacing reduction between folder row sets, keeping the approved separator/icon/title positions unchanged.
- Retained the folder size label and three-dot rename/move/delete menu. The move destination list now also offers Vault, another folder, and the top level.

# SoonNote v8.8.26

- Kept the approved separator-to-icon/title offsets and tightened the spacing between folder row sets.
- Added a right-aligned three-dot folder menu for rename, move, and delete. Move destinations include another folder (nesting) or the top level.
- Added an estimated per-folder data size in KB immediately to the left of the menu.

# SoonNote v8.8.25

- Reduced top separator-to-icon spacing to 0px and top separator-to-title spacing to 10px in My Folder.
- Removed row bottom padding so successive folder rows sit closer together.

# SoonNote v8.8.24

- Adjusted My Folder row spacing: the folder icon starts 2px below the top separator, and the title starts 20px below it.

# SoonNote v8.8.23

- My Folder is now a single-column repeating list: each row starts with a top separator, followed by the folder icon and title; the extra lower separator is removed.
- Set the separator-to-icon top spacing to 5px and placed the title slightly below the icon's vertical center.

# SoonNote v8.8.22

- My Folders now places each folder title immediately beside its unchanged folder icon and vertically centers the title with the icon.
- Removed the note-count label from ordinary My Folder cards. Reduced top/bottom card padding and row gaps further so more folders fit on screen (target: 15 where 12 previously fit).

# SoonNote v8.8.21

- My Folders cards keep the existing folder icon and title, place the note count right-aligned on the same row as the title, and remove the modified-date text.
- Reduced each folder card's top and bottom padding by 30%.

# SoonNote v8.8.20

- Corrected the timestamp: the v8.8.19 GitHub commit was recorded at `12/21/2026 12:38:49 EST` (Philadelphia), while the Settings field had incorrectly been hard-coded to December 14.
- The release build now generates the Settings update timestamp from the build clock in the `America/New_York` timezone, including EST/EDT automatically, so future dates will not be hard-coded from a stale date.
- Retained the one-time update-complete notice for existing installs and the timestamp directly below the app version.

# SoonNote v8.8.19

- On the first launch after a version upgrade, show a one-time update-complete message over the initial screen. New installs do not receive an upgrade notice.
- Settings now always shows the release date/time directly below the app version in Philadelphia Eastern time: `12/14/2026 12:38:23 EST (필라델피아 기준)`.

# SoonNote v8.8.18

- The blue four-corner crop handles are now available for both Camera and Scan images; they and the edge sliders adjust the rectangular crop before Vault encryption.
- Corrected the Vault folder floating + action to create a note in the current folder. Creating a subfolder remains available from the folder actions menu; note creation also remains in the Vault tools menu.

# SoonNote v8.8.17

- The Vault Scan editor now has four draggable blue corner handles; dragging each corner adjusts the rectangular crop. The edge sliders remain as fine controls.
- Replaced technical scaling percentages with three plain-language output choices: Original (recommended), Screen/share (long edge up to 1920 px), and Print (300 dpi reference, long edge up to 3600 px/about 12 inches). Smaller originals are not artificially enlarged. Choosing a smaller output asks whether to keep the original resolution; the UI explains the larger file tradeoff.
- In a Vault folder, the floating + now creates a subfolder under the current folder. New note remains available from the Vault ⋮ tools menu.

# SoonNote v8.8.16

- Added image editing after Vault Camera capture and Scan. Camera keeps the captured framing and offers 25–200% output sizing; Scan also retains manual edge cropping.
- When the chosen output is smaller than the original, a prompt offers to restore output dimensions to 100%. This uses interpolation only; it cannot recover lost detail and may increase file size.
- The floating + inside a Vault folder now creates a new note in that folder; the folder's ⋮ menu still has New subfolder.
- Reduced the Undo toast window from 10 to 7 seconds.
- Underline formatting control U now visibly has an underline in the T toolbar.

# SoonNote v8.8.15

- Fixed the actual Vault folder hub drag path: the legacy Vault folder cards had explicitly skipped the shared drag handler, and that handler rejected all Vault sessions. Vault hub cards and detail subfolders now use the same long-press/drop animation and path-based move operation as regular folders; Vault changes stay encrypted and do not sync.
- Long-press without dragging opens the Vault folder's own action menu. Dropping onto a sibling nests it; moving a nested folder up one level uses the same confirmation flow.
- Vault Trash / Move Notes tools remember their document-Vault return location; Android Back returns to that Vault view directly instead of walking through the legacy folder hub pages.

# SoonNote v8.8.14

- Isolated the document Vault from the legacy Vault folder hub and note grid: opening it closes any legacy folder overlay, its backdrop is opaque, and leaving Vault returns to ordinary My Note instead of restoring the old Vault home screens.
- Simplified document-Vault Back behavior: a subfolder/dialog closes one level at a time; Back at Vault Note root exits cleanly to My Note. A saved previous folder screen is not restored.
- Disabled browser credential autofill suggestions on ordinary dialog text inputs such as subfolder names.
- Rechecked Vault folder create/drop handling and the photo-file row layout from v8.8.13.

# SoonNote v8.8.13

- Rechecked and repaired Vault folder nesting: subfolder creation is relative to the open parent (also available from a folder’s ⋮ actions), supports slash-separated paths, and creates a real parent/child hierarchy.
- Long-press drag now uses explicit touch handling and custom list scrolling so touch scrolling does not cancel the gesture. Vault folder rows show the same picked-up, floating, drop-target, and reflow feedback as regular folders. Descendant/cycle and duplicate moves are rejected.
- Vault photo/file rows span the available width in card-grid view. Their image tile is slightly larger, and photo/file title plus description stay horizontally aligned on one line.
- Bottom action order is Import, Camera, Scan; Import is labeled “가져오기” without a plus sign.
- Removed the unused legacy paper-thumbnail renderer and its old view CSS. The active Grid/List/Titles + content preview options remain available.

# SoonNote v8.8.12

- Vault folder creation now follows the regular folder subfolder rule: create a child relative to its parent, with slash-separated multi-level paths supported.
- Vault folders can be long-pressed and dragged onto another folder to nest them, with matching pickup, floating, drop-target, and reflow animations. Self/descendant and duplicate-name moves are rejected; linked Vault folder paths and document parents are updated together.
- Reordered Vault's bottom actions to Import, Camera, Scan. The Import label is now plain “Import” / “가져오기” without a plus sign.

# SoonNote v8.8.11

- Moved Vault note-view choices (Grid, List, Titles + content preview) from the toolbar into the left three-dot menu beside “Vault Folder” (and the corresponding note-list menu inside a Vault folder). The choices and saved setting behavior are unchanged.
- Kept note sorting, including “Title”, in that same menu.

# SoonNote v8.8.10

- Kept Vault note-view choices (Grid, List, Titles + content preview) unchanged. The note sort option “Title” remains in the three-dot menu beside “Vault Folder”.
- Reduced the Camera, Scan, and Import action bar to 75% of its previous width and aligned it to the left; button height, spacing, and text sizing are unchanged.

# SoonNote v8.8.9

- “Titles + content preview” in Vault now gives note content enough room to remain readable instead of clipped/obscured.
- Softened note-title weight in list views in the home screen, folders, and Vault.
- Moved Vault note sorting into the three-dot menu beside “Vault Folder”; moved Vault folder sorting into the three-dot menu beside “Vault Note”.
- Replaced Vault note/folder creation toolbar buttons with a circular lower-right plus FAB, matching the home-screen control. In a nested Vault folder, the menu retains a New note action.
- Preserved encrypted Vault settings and existing Undo behavior; no data/schema change.

# SoonNote v8.8.8

- Vault 노트의 바둑판 보기를 첫 화면 카드와 같은 실제 노트 카드(색상, 제목 막대, 글꼴, 본문 미리보기, 체크리스트 진행 표시)로 바꿨습니다. 미세한 종이 썸네일 대신 읽을 수 있는 카드 내용을 표시합니다. 목록과 제목·내용 보기에도 공통 카드 내용을 사용합니다.
- 되돌리기 안내를 더 선명한 카드형 버튼으로 다듬고, 버튼 이름을 언어와 관계없이 영어 **Undo**로 고정했습니다. 표시 시간은 10초입니다.
- CSP 자동 검사, 앱·서비스 워커 버전 일치 검사를 유지했습니다.

# SoonNote v8.8.7

- Vault 노트 화면(첫 화면과 폴더 안)에서 바둑판·목록·제목과 내용 미리보기를 선택할 수 있습니다. 선택은 암호화된 Vault 설정에 저장됩니다.
- 일반 노트와 Vault 노트를 휴지통으로 옮기면 저장 성공 후 5초 동안 되돌리기 버튼이 표시됩니다. 일반 폴더와 Vault 폴더, Vault 사진/파일 삭제에도 같은 5초 되돌리기를 제공합니다.
- 되돌리기 저장에 실패하면 기존 삭제 상태를 유지하고 실패 안내를 표시합니다. 휴지통에서 영구 삭제하거나 30일 후 자동 영구 삭제되는 항목에는 되돌리기를 제공하지 않습니다.
- 기존 데이터 형식과 Vault 암호화 저장은 유지됩니다. SQL 실행이나 Vault 초기화가 필요하지 않습니다.
- 빌드 단계에서 원본 HTML·압축 HTML·호스팅 보안 헤더의 CSP 해시를 각각 검사하고, 앱 버전과 서비스 워커 버전이 다르면 빌드를 중단하도록 안전 검사를 강화했습니다.

# SoonNote v8.8.5

- Vault folder summaries now show photo counts before note counts.
- The cross-store move picker names Vault's no-folder destination clearly as “Vault home (no folder)”; selecting it puts notes on the Vault note screen instead of inside a folder.
- No storage schema change; existing Vault contents remain untouched.

# SoonNote v8.8.4

- Fixed folder deletions not reaching a device that missed the live update: sync now removes stale, already-synced folder copies absent from the server and keeps linked notes visible without a folder.
- Folder color now syncs between devices, including live updates. Existing Supabase projects need the safe, additive `FOLDER_COLOR_MIGRATION.sql` once; it only adds a nullable column and keeps all current data. Sync the phone first so its existing color choices seed the server.
- New folders, pending local/offline folders, and local Trash entries are preserved during reconciliation.
- No Vault data or SQL table is reset or deleted.

# SoonNote v8.8.3

- Removed the duplicate enlarged folder image during long-press dragging; the original folder card follows the finger.
- Folder trash now includes nested subfolders. Restoring a parent restores the trashed folder tree; permanent deletion removes that tree while keeping notes.
- Long-pressing a nested folder asks for confirmation. “Yes, move” moves it one level out and carries descendants; “Other actions” opens the folder menu.
- Smoothed the folder drag-follow motion. The one-level-up drop zone remains removed.
- No database schema change; no SQL migration required.

# SoonNote v8.8.2

- Removed the unreliable “move up” drag target. Long-pressing a nested folder asks for confirmation; choosing “Yes, move” moves it one level out, and its descendants follow. Choosing “Other actions” opens the folder menu.
- Drag-and-drop onto another folder still creates a subfolder.
- No database schema change; no SQL migration required.

# SoonNote v8.8.1

- Fixed the “Move outside the parent” drop area flickering and missed drops: its hit zone is now larger and detected from stable screen coordinates, and highlighting no longer shifts it away from the finger.
- Clarified the Korean drop label to “상위 폴더 밖으로 이동”.
- Made the one-level-out folder transition longer and smoother. Child folders and their descendants continue to move together.
- No database schema change; no SQL migration required.

# SoonNote v8.8

- Smoothed interaction throughout the app with longer easing, clearer pickup feedback, and animated list reflow. Reduced-motion preferences remain respected.
- Folder long-press now visibly lifts the card, follows the finger with a soft ghost, highlights valid drop targets, and animates folder positions after a move.
- Added a visible “Move one level up” drop zone while dragging a nested folder, so it can be pulled out of its parent without renaming.
- No database schema change; no SQL migration required.

# SoonNote v8.7.12

- Main-screen ⋮ → Trash now opens the folder-style trash list, with a 30-day retention notice and days remaining on each item. Expired regular folders are purged along with expired notes.
- Removed the trash shortcut from inside a folder detail page.
- Normal folders can be nested by long-pressing and dragging one onto another; descendant paths move together and collisions/self-drops are blocked.
- Added a Vault-only note sort selector (color, recently edited, created, title, manual). Manual order supports long-press drag.
- Vault file/photo rows no longer show a ⋮ button; long-press opens a consistent Rename / Move / Delete / Cancel menu. Moving a grouped photo moves the group.
- No database schema change; no SQL migration required.

# SoonNote v8.7.11

- Serialized full sync requests so overlapping login/reconnect/manual syncs do not race.
- Green status now requires both upload and download to succeed.
- Folder table read errors are no longer ignored; folder upload/download failures remain visible instead of being hidden by a successful note pull.
- Ignore an older server response if a newer server version of that note was already applied.
- No database schema change; no SQL migration required.

# SoonNote v8.7.10

- Corrected the recovery-key instructions in Settings and the built-in Korean/English guide.
- Bumped the manual revision so existing users receive the corrected guide unless they edited it.
- Removed dangerous advice to drop/recreate a live notes table; clarified that `schema.sql` is for a new Supabase project only.
- No changes to note storage, Supabase schema, or sync behavior.

# SoonNote v8.7.9

- The recovery-key button is shown immediately when a key exists; the lock screen tells the user where to enter it.
- A valid recovery key now opens the Vault and offers a two-entry flow to set a new Vault password without the forgotten password.
- The password reset re-encrypts the Vault with the new password and issues a fresh recovery key; the old key is no longer valid.
- Canceling the new-password prompts leaves the recovered Vault open and does not change its password.
- Account email reset remains for the Supabase sync account only; Vault recovery stays end-to-end and uses the recovery key.

# SoonNote v8.7.8

- Recovery-key creation now asks for the current Vault password every time, including when the Vault is already unlocked. Replacing a key clearly warns that the old one stops working.
- Added a “Test key” action that verifies the saved recovery key against the encrypted Vault without locking or changing the Vault.
- Recovery keys generated from this version contain 80 random bits; existing 8-character keys remain accepted.
- Fixed password dialogs trimming spaces from passwords.
- Password-change screen now explains that the current password is requested in a separate confirmation box after Save.

# SoonNote v8.7.7

- Fixed the PWA home-screen “New note” shortcut (`?new=note`), which previously opened the app without creating a note.
- Made the minifier build script find local/nearby Node.js packages or tools on PATH instead of using a hard-coded computer path.
- No change to the sync account, database, or existing note format.

# SoonNote 변경 이력 / Change history

아래는 앱 화면에 들어 있던 전체 변경 이력입니다. 앱 크기를 줄이기 위해 이 파일로 옮겼습니다.
(Full history moved out of the app to keep the download small.)

```
<!--
═══════════════════════════════════════════════════════════════
  SoonNote  —  V8.7.6
  V8.7.6 changes  (2026-12-11)
   1. [BUG] 복구 키 생성 실패 (설정 → 복구 키 → 비밀번호 → 아무 일 없음)
      - issueRecoveryKey() 는 32바이트 원본 키가 필요한데, 그 값은 setVaultPin 직후
        메모리(VLT._newKeyBytes)에만 있었고 persist 후 지워졌다(_newKeyBytes.fill(0)).
      - vaultVerify() 는 {ok,key} 만 돌려주고 keyBytes 를 돌려주지 않았다.
      - 수정: vaultVerify 가 keyBytes 를 반환, 설정 버튼이 vaultKeyBytesForRecovery 에
        담아 mintAndShowRecoveryKey → issueRecoveryKey 로 전달. 실패 시 toast 로 알림.
      - 재현 테스트: setVaultPin → reload → openSettings → #stRecoveryBtn →
        'password12345' → 카드 SOON-XXXX 표시 확인.
   2. [SECURITY] Vault 가 열려 있을 때 현재 비밀번호 없이 변경 가능
      - 기존 조건: if(hasVaultPin()&&VLT.encrypted&&!VLT.key) → 잠겼을 때만 확인
      - 수정: if(hasVaultPin()) → 항상 현재 비밀번호 확인
      - 검증: 오답 → 'Wrong current password. Nothing was changed.'
              정답 → 이전 비번 무효, 새 비번 작동.

═══════════════════════════════════════════════════════════════
  SoonNote  —  V8.7.5
  V8.7.5 changes  (2026-12-11)
   1. 설정 → DATA 의 복구 키 줄이 'Not created / yet' 로 두 줄 접히던 것을
      한 줄로 정리 (white-space:nowrap, 상태 문구 축약).
   2. 동작 변화 없음.

═══════════════════════════════════════════════════════════════
  SoonNote  —  V8.7.4
  V8.7.4 changes  (2026-12-11)
   1. [CRITICAL] 폴더 안의 폴더가 보이지 않던 버그
      v8.7.3 에서 하위 폴더 복사본을 숨기려 넣은 필터가 반대로 동작했다.
      isChild 집합에 '부모 경로'까지 넣은 뒤 !isChild.has(...) 로 걸러서
      부모(업무)가 목록에서 사라지고 자식(업무/회의)만 남았다.
      결과: 업무를 열면 하위 폴더가 하나도 없는 것으로 보임.
      수정: 각 폴더 경로 p 에 대해 p 의 '앞부분'이 다른 폴더 경로와 일치하면
      (=다른 폴더의 하위이면) 숨긴다. 부모는 항상 남는다.
      검증: 업무 → ⋮ → New subfolder '회의' → 닫고 다시 열기 → '회의' 유지.
   2. 복구 키가 비밀번호 재설정으로 오해되던 UX
      issueRecoveryKey() 는 기존 키를 복구 코드로 감싸기만 하고 auth 는 건드리지 않는다.
      다이얼로그/토스트/설정 안내문을 "비밀번호는 바뀌지 않습니다"로 수정.
      검증: sk.vault auth 지문이 생성 전후 동일, 동일 비밀번호로 vaultVerify ok.

═══════════════════════════════════════════════════════════════
  SoonNote  —  V8.7.3
  V8.7.3 changes  (2026-12-11)  ← 2차 지적 4가지
   1. 사진 사이 간격 (사용자가 실제로 보는 화면 = '사진 세트' 뷰)
      8.7.2 는 노트 편집기의 사진 칩(line-height)만 고쳤고, 사진 세트 뷰의
      .photo-stack-item 은 손대지 않아 사용자 눈에는 그대로였다.
      이제 .photo-set-view .photo-stack-item + .photo-stack-item 의
      margin-top/padding-top 을 4px → .9em(약 20px) 로. 사진 사이 35px → 68px.
      편집기 사진(img.edimg.al-block)도 margin .3em → .75em.
   2. 폴더 목록 위/아래 여백 불균형
      원인: .fh-folder 의 min-height:3.45em 이 내용보다 큰 높이를 강제해
      아래쪽 여백만 커 보였다. 행에 min-height:0 + align-content:center,
      위/아래 padding 을 동일한 .5em 으로 통일 → 위 13px / 아래 13px.
   3. 하위 폴더 복사본
      renderFolderHub 의 arr=ALL_FOLDERS() 가 자식 폴더까지 바깥 목록에 넣어
      '업무' 안의 '회의' 가 바깥에도 독립 폴더처럼 보였다.
      검색 중이 아니면 자식 경로 폴더를 목록에서 제외 → 부모 안에서만 보임.
   4. 복구 키
      Vault 잠금 화면(#vGate)의 '지금 만들기' 버튼은 잠금 상태에서 동작하지
      않아 태그만 남았다 → 완전히 제거.
      설정 → DATA(백업) 의 'Back up / Restore' 바로 아래로 이동,
      'Not created yet / Already created' 상태 표시 + '키 만들기' 버튼.
      잠겨 있으면 그 자리에서 비밀번호를 입력받아 발급한다.
   5. 폴더 화면이 열렸는데 첫 화면 안내문이 비치던 문제도 renderFolderHub 에서 수정.

═══════════════════════════════════════════════════════════════
  SoonNote  —  V8.7.2
  V8.7.2 changes  (2026-12-11)  ← 지적된 4가지 수정
   1. 사진 사이 간격: 8.7.1은 사진 칩의 margin만 바꿔 실제 화면이 그대로였다.
      이번엔 사진 칩의 line-height를 1.75로 올려 칩 높이 27px → 37px,
      칩 사이 실제 간격이 벌어지게 했다.
   2. 폴더 사이 간격: 8.7.1(47→62px)이 너무 넓다는 지적. 늘어난 양의 절반만 남겨
      47px → 69px (약 1.5배)로 조정.
   3. 복구 키 발견성:
      · 설정 → Vault의 '🔑 복구 키' 줄이 비밀번호가 있으면 항상 보임.
        슬롯이 없으면 라벨이 '복구 키 (아직 없음)' + 버튼 '키 만들기'.
      · 잠금 상태에서도 그 버튼이 비밀번호를 받아 바로 키를 발급.
      · Vault 잠금 화면(#vGate)에도 '아직 복구 키가 없습니다 · 지금 만들기' 버튼 추가.
      · 기존 사용자(비밀번호만 있고 복구 슬롯 없음)에게 행이 영영 숨겨지던 버그 수정.
   4. 하위 폴더 표시: 폴더 상세 화면(renderFolderDetail)이 하위 폴더를 전혀
      보여주지 않았다. 이제 노트 목록 위에 '하위 폴더' 카드 목록(이름·노트 수·›)을
      표시하고 탭하면 그 하위 폴더로 들어간다. 첫 화면 안내문이 겹치던 문제도 수정.
   5. 그 밖의 동작 변화 없음 (회귀: 부팅·탭·이동·Vault 재개방 0 errors).

═══════════════════════════════════════════════════════════════
  SoonNote  —  V8.6.4.19-beta
  V8.6.4.19 changes  (2026-12-11)  ← patch release built from the v8.6.4.18 package
   1. FIX (data safety): pruneBackups was declared twice — the storage-recovery
      version (a count) and the backup-retention version (an array). The second
      declaration silently replaced the first, so save()'s quota recovery threw
      "list.forEach is not a function" and never freed space. The recovery
      implementation is now retireOldestBackup(); save() calls it.
   2. FIX (sync): ensureSyncLib() was called in six places (session restore,
      connection test, settings check, sign-in, ...) but was never defined.
      It is now implemented (waits up to 12 s for the deferred vendor bundle),
      so a missing/blocked vendor/supabase.min.js no longer breaks sign-in with
      ReferenceError before the helpful 404 message can appear.
   3. FIX (a11y): the sync status dot is now a real <button> — a <span> must not
      carry aria-label (axe: aria-prohibited-attr).
   4. FIX (i18n): bottom tab labels were hard-coded English ("My Note",
      "My Folders") even in Korean; they now follow the app language.
   5. FIX (PWA): <meta name="theme-color"> now switches with the dark theme, so
      an installed app's status bar no longer stays light gray in dark mode.
   6. CSP: the inline-script SHA-256 was recomputed for this build in
      index.html, _headers and DEPLOYMENT_HEADERS.txt.
      Run tools/patch_index.py after any JS edit — a stale hash blocks the app.
  (V6.0 → ... → V6.6 → V6.7 → V6.7.1)


  V8.5 changes  (2026-12-03)  ← GitHub Pages ready
   1. Backups now carry app settings (theme, fonts, sort, language, first screen,
      sync address); a file import can apply them, so a new address looks the same.
   2. First run on a *.github.io address with no data shows a one-time move guide
      with a direct "Import backup" button (browser storage is per-origin).
   3. Other sites can no longer embed the app in an iframe (script frame guard):
      GitHub Pages ignores _headers and browsers ignore frame-ancestors in <meta>.
   4. Service worker: static assets are precached with ?v=<version> URLs and fetched
      with cache:'no-cache' on a miss, so GitHub Pages' 10-minute cache cannot keep
      serving the previous files.
  V8.4 changes  (2026-12-03)  ← security patch
   1. Vault: the password verifier is no longer the AES key (PBKDF2 512-bit split).
      auth now stores only a verifier; legacy vaults are re-encrypted on first unlock.
   2. Vault warm session: the key is kept only as a non-extractable CryptoKey in
      IndexedDB; the legacy localStorage copy (sk.vault.session) is deleted at startup.
   3. sanitizeHTML: children of unwrapped unknown tags are re-inspected (XSS bypass).
   4. linkify: quotes are excluded from auto-linked URLs (attribute injection).
   5. Reminders use ServiceWorkerRegistration.showNotification() (Android Chrome rejects
      new Notification()) and far-future reminders are no longer dropped.
   6. Old on-device backups: vault snapshots that could be opened without the password
      (v1 auth) are removed once the vault has been migrated.
   7. Service worker: only SoonNote caches are deleted on activate.
   8. Accessibility: dialog roles and labels, aria-live toast, accessible names for
      icon-only buttons and form fields, translated aria-labels.
   9. i18n: missing dictionary keys added, inline translations in the English dictionary
      are now used, and L_EXTRA provides a table for the remaining dynamic strings.

  V8.3 changes  (2026-09-12)
   1. Fixed the note-card content preview weight at 550.
   2. Moved home View, Trash, and Settings actions into a right-edge ⋮ menu with
      icons and labels; View settings expands to Grid, List, and Titles + preview.
   3. Kept Vault-specific options available from the same ⋮ menu.
   4. Equalized the visible spacing between Undo, T, photo-link, and color controls.

  V8.2 changes  (2026-09-12)
   1. Added a visible Select notes button as a predictable alternative to long-press.
   2. Long-press selection now tolerates up to 14px of touch jitter, shows pending
      feedback, and consumes the release click so the selected card stays selected.
   3. Shared the behavior across main notes, folder-detail notes, and folder tiles.
   4. Manual sort distinguishes a stationary hold (select) from a held drag (reorder).
   5. Kept Select all, Move, Delete/Trash, and Restore actions; fixed Select all so
      changing its label cannot be mistaken for a background tap.

  V7.7.0 changes  (2026-09)
   1. Bottom bar chips 전체/노트/폴더 = note-title size & weight (1em --ui, 800).
   2. Bottom bar darker (#d6cfc8).
   3. Folder card shadow stronger.
   4. Folder color dots = exact note palette (5), larger dots.
   5. All trash icons pinned to the folder-top-bar trash size.

  V7.6.9 changes  (2026-09)  ← user-feedback (7 items)
   1. Bottom bar: 📁 icon replaced by the word '폴더'.
   2. Bottom bar slightly darker (#e3ded8).
   3. Folder hub: tapping the 'notes N' block enters folder-select mode
      (checkbox on each card, delete bar) → move selected folders to trash.
   4. Folder card: thin drop shadow.
   5. Folder color (5, same palette as notes) picked when adding a folder.
   6. Folder hub ⋮: '정렬 기준' (name / recent / count) restored.
   7. All trash icons unified to the folder-top-bar SVG trash icon.

  V7.6.8 changes  (2026-09)
   1. Folder hub card: no empty space under the folder name (32px -> 6px);
      card height follows content.

  V7.6.7 changes  (2026-09)
   1. Folder hub card: light-brown upper area, less space above the icon.

  V7.6.6 changes  (2026-09)
   1. Reverted v7.6.5 #2: notes inside a folder look like main screen (title top).
   2. Folder hub card: note-count is a brown block filling the bottom 1/4.
   3. Folder detail title is a white box / black text from the start.

  V7.6.5 changes  (2026-09)
   1. Folder rename box = same white box / black text as note title.
   2. Notes inside a folder: title strip moved to card bottom, filled brown.

  V7.6.4 changes  (2026-09)
   1. Toast/info duration set to 5 s / 8 s (long text).

  V7.6.3 changes  (2026-09)  ← user-feedback (5 items)
   1. Toast/info messages stay 3x longer (6.6 s / 13.2 s for long text).
   2. ↶ Undo and T 110% larger.
   3. Folder top bar: full-bleed (sides+top), same height as note top bar,
      slightly darker green (vault: darker pastel red).
   4. S badge: white outline ring.

  V7.6.2 changes  (2026-09)  ← user-feedback (5 items)
   1. Note top bar = S · Title · ↶ · T · 🖼 · Color · ⋮ (all notes). View/edit
      mode split, ✓ save button and pencil removed — always editable.
   2. Autosave 0.6 s after typing stops (was 3 s).
   3. T box: Italic, blue, green removed; smaller (128px).
   4. Title: single tap = caret, double tap = select all.
   5. Folder screen: dark top bar; folder card note-count as dark badge.

  V7.6.1 changes  (2026-09)  ← test-round fixes (approved)
   BUG-001 Editing content was lost when the app went to background/pagehide
           before the 3 s autosave → flushEd(true) on hidden/pagehide.
   BUG-002 Opening the photo picker backgrounds the web app; on return the
           "reset to first screen" closed the editor and the new photo link was
           dropped (and its meta pruned) → ui.pickingPhoto guard (≤3 min),
           prune only after the editor is closed, cancel detection.
   UX-001  Clearer session-only message in the browser fallback.
   Settings: "Data size" (notes data / all app data) — 2 lines only.
   FEATURES.sync switch: one flag disables sync everywhere (UI+network+timers).

  V7.6.0 changes  (2026-09)  ← product direction: text-only notes, no photo storage
   · Camera removed. Gallery/paste image insertion (base64 into note) removed.
   · New 🖼 "Link photo": stores only a tiny reference {uri,name,size,added}
     in sk.photolinks (or encrypted inside the Vault payload); note body holds
     <a class="plink" data-pid>. Photos open in the system viewer via the
     Capacitor PhotoLink plugin (Photo Picker + takePersistableUriPermission).
     In a plain browser: session-only viewing (in-memory Blob), nothing stored.
   · Existing base64 images in old notes still render/delete (legacy only).

  V7.5.9 changes  (2026-09)  ← user-feedback round 12 (3 items)
   1-2. Folder hub ⋮ and folder-detail ⋮: removed Sort and per-row items.
   3. T (format) box: removed the top-right × button.

  V7.5.8 changes  (2026-09)  ← user-feedback round 11 (5 items)
   1. Vault password prompt: after a vault-snapshot restore (device list or
      file import) the password popup (gate) opens immediately; first-time
      password set enters the vault directly. No more "open the vault" toasts.
   2. Vault ⋮ menu: removed View / Sort / Notes-per-row items.
   3. Editor ⋮: Reminder overlay raised above the editor (z-index 90) so it
      actually works; removed Move-to-folder / Select-all-text / Move-to-Vault.
   4. Pinned notification persists until unpinned: sw.js re-posts pinned
      notifications on notificationclose (unless SK_UNPIN was announced);
      syncPinnedNotifications() on start/foreground restores missing ones.
   5. Icon number badge: OS-generated from the notification — app never uses
      the Badging API; cannot be suppressed from the web app (explained).

  V7.5.7 changes  (2026-09)  ← user-feedback round 8 (2 items)
   1. Vault home (main screen inside Vault) background = pastel red
      (light #f8e4e1 / dark #312422), following the Vault's own theme.
   2. Move-targets screen list scaled to 120% — row height, icons and text.

  V7.5.6 changes  (2026-09)  ← user-feedback round 7 (3 items)
   1. Vault gate password field is now a masked contenteditable — browsers
      (Google/Chrome etc.) cannot attach saved-password autofill to it, so a
      saved password can never auto-open the Vault on a shared device.
   2. Move button: kept ➡️, removed the extra white box (base .sbtn style).
   3. Move destinations: step-by-step drill-down — root tiles
      [첫 화면 / 폴더 / Vault]; tapping one shows what's inside (folders /
      notes) and you move from there. The v7.5.5 150% row scaling is gone.

  V7.5.5 changes  (2026-09)  ← user-feedback round 6 (4 items)
   1. Vault gate no longer triggers browser saved-password autofill
      (autocomplete=new-password) — a saved password can no longer auto-open
      the Vault on a shared device.
   2. Selection-bar Move button: up-arrow (📤) → right arrow (➡️), larger &
      bolder so it is clearly visible.
   3. Move-targets screen (folder list shown by the Move button) scaled to
      150% — bigger rows and text.
   4. Note colors 7 → 5: Ivory/White removed; existing notes (5→0, 6→1) and
      default color auto-migrate.

  V7.5.4 changes  (2026-09)  ← user-feedback round 5 (3 items)
   1. Note font weight stages: 500/700/900 → 500/600/700 (Normal/SemiBold/Bold).
   2. Selection bar: new Move (이동) button left of the trash button — move selected
      notes to a folder / out of folders / to Vault from the main screen or any
      folder detail (normal + Vault). Reuses the existing move flow & slot model.
   3. Saving a note with content but an empty title now stores the title as
      '제목 없음' (No title) instead of an empty string.

  V7.5.3 changes  (2026-09)  ← user-feedback round 4 (4 items)
   1. Vault warm session now survives page reload / app restart until the auto-lock
      deadline (sk.vault.session, key verified by AES-GCM before adoption). The
      timeout remains the only password boundary.
   2. Selection checkbox shrunk to 50%; folder-detail (normal + Vault) notes get the
      same long-press selection + Delete; folder-tile long-press rename removed.
   3. Folder-detail title tap opens an inline rename box at the title position
      (Enter/blur commit, Escape cancel) — normal + Vault folders.
   4. Folder hub is fixed at 4 folders per row (normal + Vault); the old
      folder 'View' size options are removed.

  V7.5.2 changes  (2026-09)  ← user-feedback round 3
   1. Folder Back: deterministic one-layer-per-press slot model (Folder & Vault Folder).
   2. Vault warm session: auto-lock timeout is the only lock boundary (pagehide no
      longer wipes the key; deadline re-checked on foreground/bfcache/re-entry).
   3. Note font weight: 4 stages → 3 stages (Light removed, fwVer=3 migration).
   4. Global font weight for all notes; ⋮ menu boxes close on background tap.

  V7.5.1 changes  (2026-09)  ← security & robustness patch
   1. Vault reminder notifications no longer carry note title/body (generic text only),
      matching the pinned-notification policy in SECURITY_NOTES.
   2. Vault auto-lock deadline is re-checked on foreground return / bfcache restore,
      so a frozen background timer can't leave the vault past its real deadline.
   3. Programmatic back uses a counter instead of a boolean, fixing a missed
      history.back() when two layers closed within 300ms.
   4. On-device backup save now reports failure; export toasts distinguish
      "file saved" from "on-device copy failed (storage full)".
   5. Service worker refreshes the cached root document ('./') on successful
      network navigation, not only './index.html'.

  V7.3 changes  (2026-09)  ← independent views and safe Vault auto-lock
   1. Vault v2 encrypts notes, folders, and vault settings in one AES-GCM envelope; backups retain ciphertext only.
   2. Folder management is rebuilt as separate list and detail screens; detail columns use an independent setting.

  V6.7 changes  (2026-09)
   1. Settings title: "Settings" -> "Full settings" (전체 화면 설정)
   2. Settings > font block rebuilt:
      - removed the "Note font size (10-25pt)" label and the - / + stepper
      - the live sample now sits in a solid bordered box
      - new sub-heading "노트 글자 조절 / Note text controls"
      - three sliders: SIZE (10-25pt) · LETTER SPACING (-0.5~2.0px) · LINE HEIGHT (1.0-2.0)
      - font weight select stays right below them
      Letter spacing + line height are NEW settings. They apply to the NOTE BODY only
      (home-screen card previews are untouched) and their defaults (0 / 1.05) render
      exactly like V6.6, so existing notes do not change appearance.
   3. Pencil icon: darkening filter removed and size reduced to ~85% (it looked
      oversized and dull). The drawing itself is unchanged for now.
   4. T (format) panel: fixed width dropped, so the empty space on the right is gone.
      Font size and line spacing are now sliders. Because both act on the CURRENT
      SELECTION, the selection is remembered on pointerdown and re-applied once when
      the finger/mouse is released (applying on every drag step would re-wrap the
      text over and over).
   5. NEW: a checkbox button to the LEFT of the pencil. Tapping it saves the note and
      returns to the list. It is shown in both view and edit mode, so the duplicate
      check mark that used to appear only in edit mode is hidden (same action).
   6. FIX (PC): the bottom folder bar was practically invisible on a desktop screen —
      its colour is nearly identical to the page background and the chips huddle in the
      far-left corner of a very wide bar. On screens >=900px it now has a clear top
      border, a slightly stronger background and the chips are centred in the same
      1000px column as the notes. Phone layout is untouched.

  V6.6 changes  (2026-09)
   ** FIX: "notes would not open" **
      When a new service worker took control, the app called location.reload()
      immediately - even while the user was in the middle of opening or
      editing a note. The screen reloaded, so the note appeared not to open,
      and unsaved text could be lost.
      The reload is now deferred until the user is idle (not editing, nothing
      open) and the draft is flushed first.
   · Trash checkbox is bigger and much bolder; restore arrow enlarged again
   · Verified offline: the app opens, and notes can be read, edited and
     created with no internet; changes upload automatically when back online.

  V6.5 changes  (2026-09)
   1. + button moved 1mm further down
   2. FIX: manual reorder still did nothing on a real phone. The card was
      picked up but the browser fired pointercancel the moment the finger
      moved, because touch-action was not disabled on the dragged card.
      Now uses pointer capture + touch-action:none + touchmove fallback.
   3. Restore arrow in the trash bar is much larger and bolder
   4. Palette: Sage and Baby Blue swapped (3rd <-> 4th)
   5. Pencil: white circle removed, icon darkened and enlarged to 105%
   6. The T (format) panel can now be dragged by its top handle, so it no
      longer covers the text you are editing. Position is remembered.
   7. FIX (important): shrinking the font size did nothing. Each change
      wrapped the selection in ANOTHER span, and in CSS the innermost
      font-size wins - so 24pt -> 10pt still rendered at 24pt. Inner
      font-size declarations are now stripped before re-wrapping.
   8. Removed leftover dead code: .selmark, #vFab, .justAdded, .itemrow.moving,
      .ov (typo for .overlay), dropBefore(), atPoint(), ui.dragId,
      sbColor/sbHi handlers. Also connected syncDotInfo(), which was written
      in V6.2 but never wired to the sync dot.

  V6.4 changes  (2026-09)
   1. The + button is 80% size and nudged 2mm right / 1mm down
   2. Manual ordering now works by FINGER DRAG (it was desktop-mouse only
      before, so it simply did nothing on a phone). Long-press a card to pick
      it up. Cards slide smoothly (FLIP) instead of jumping. Checklist rows,
      image moves and screen transitions are animated too.
   3. Trash is now clearly distinct: a red banner at the top, a checkbox on
      every card, and Select all / Deselect all in the top bar.
   4. Palette reordered to Dusty Rose, Nude, Sage, Baby Blue, Lavender,
      Ivory, White. Existing notes keep their real colour (auto-migrated).
   5. The pencil now sits on a white circle so it stands out on any card
      colour; the colour box next to it is 85% size.

  V6.3 changes  (2026-09)
   · S badge reworked into a "dreamy" experience:
       breathing aura around the badge, sparkle burst on tap,
       frosted-glass card with a passing light sheen,
       message typed out one letter at a time
   · Messages are now time-aware (morning / afternoon / evening / night)
     with 5 messages per slot = 20 per language, identical wording in all
     5 languages (100 total). Recently seen ones are not repeated.
   · Badge and card colors shift with the time of day
   · Respects the system "reduce motion" setting
   · Sync library is local-only: vendor/supabase.min.js must be deployed with the app; no CDN script fallback runs.
   · FIX: "Test connection" reported failure even when the connection was
     fine. The RLS security check returned ok:false; it now reports success
     and appends the security warning instead.
   · FIX: a device with no local notes only pulled "changes since last sync",
     so a fresh install could stay empty. It now pulls everything.
   · FIX: server errors with a blank message showed nothing; the app now
     explains the likely cause (URL / key / paused project / missing table).
   · FIX: signing in did not survive an app restart. The saved session is
     now restored on startup (this bug existed since V6.0).

  V6.2 changes  (2026-09)
   1. Removed the version badge from the top bar (version now in Settings)
   2. Removed the floating format toolbar that appeared on text selection
      (formatting still available from the T button)
   3. App is now American English by default.
      Language order: System / English / Espanol / Korean / Japanese / Chinese
   4. Colorful pencil icon + white bold border on the color button
   5. Back button now closes exactly one step at a time (never exits early)
   6. Sync indicator dot rebuilt: grey=off, blue=idle, yellow=syncing,
      green=synced, red=error. Tap it to see details.

  V6.1 변경 요약
   · 서비스워커 network-first 로 교체 (배포 즉시 반영)
   · localStorage 저장 실패 처리 + 이미지 자동 압축
   · Supabase user_id 필터 + RLS 안내 강화
   · 본문 HTML 정화(sanitize) — XSS 차단
   · Supabase 라이브러리 로컬 번들(vendor/supabase.min.js, 2.45.4 고정)
   · Vault PIN: PBKDF2 20만회 + 솔트, 본문 AES-GCM 암호화
   · 동기화 디바운스 · 증분 pull
   · 컬러 팔레트 7색 muted pastel 로 교체
   · 줄간격 1.0~2.0 감소 정상화 + 길게 누르기 반복
   · 링크 탭 → 열기/복사 선택
   · 본문 텍스트 선택 개선
   · 언어 확장: 한/영/일/중/스페인어
═══════════════════════════════════════════════════════════════
-->
```
