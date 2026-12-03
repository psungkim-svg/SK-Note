/*
 * Developer-only focused checks for the v9.0 implementation.
 * Run from this directory with: node V9_TARGETED_TESTS.js
 * This is not a browser E2E suite and is not a runtime deployment asset.
 */
const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const { webcrypto } = require('crypto');
const html = fs.readFileSync('index.html', 'utf8');
const script = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)]
  .find(m => !/\bsrc\s*=/.test(m[1]) && m[2].trim())?.[2];
if (!script) throw new Error('inline app script not found');

function region(start, end, src = script) {
  const a = src.indexOf(start);
  if (a < 0) throw new Error('start anchor missing: ' + start);
  const b = src.indexOf(end, a + start.length);
  if (b < 0) throw new Error('end anchor missing: ' + end);
  return src.slice(a, b);
}
function makeContext(extra = {}) {
  return vm.createContext({
    console, Math, Date, Number, String, Boolean, Array, Object, JSON,
    Set, Map, WeakSet, WeakMap, RegExp, Error, TextEncoder, TextDecoder,
    crypto: webcrypto, btoa, atob, ...extra
  });
}
function load(ctx, code) { vm.runInContext(code, ctx, { timeout: 2000 }); }
let passed = 0;
function check(name, condition) {
  assert.ok(condition, name);
  passed++;
  console.log('PASS', name);
}

(async () => {
  // Vault category normalization/counts and invalid metadata cleanup.
  const mem = new Map();
  const STORE = {
    getItem: k => mem.has(k) ? mem.get(k) : null,
    setItem: (k, v) => mem.set(k, String(v)),
    removeItem: k => mem.delete(k)
  };
  const vc = makeContext({
    VAULT_CATEGORIES: ['identity', 'insurance', 'vehicle', 'other'],
    VAULT_CATEGORY_COUNTS_KEY: 'sk.vault.categoryCounts', STORE,
    L: (ko, en) => en
  });
  load(vc, region('function validVaultCategoryCounts', 'function vaultCategoryLabel'));
  mem.set('sk.vault.categoryCounts', '{bad json');
  check('malformed category-count JSON is removed',
    vc.readVaultCategoryCounts() === null && !mem.has('sk.vault.categoryCounts'));
  const notes = [
    { id: 'a' }, { id: 'b', category: '신분증' },
    { id: 'c', category: 'insurance' }, { id: 'd', category: 'vehicle' },
    { id: 'e', category: 'unknown' }, { id: 'f', deleted: true, category: 'insurance' }
  ];
  check('legacy/missing categories normalize to Other and aliases remain individual',
    vc.normalizeVaultNoteCategories(notes) && notes[0].category === 'other' &&
    notes[1].category === 'identity' && notes[4].category === 'other');
  const counts = vc.vaultCategoryCounts(notes);
  check('Vault counts exclude deleted notes and cover four categories',
    counts.identity === 1 && counts.insurance === 1 && counts.vehicle === 1 && counts.other === 2);
  mem.set('sk.vault.categoryCounts', JSON.stringify({ identity: 1, insurance: -1, vehicle: 0, other: 0 }));
  check('invalid/negative category counts are removed',
    vc.readVaultCategoryCounts() === null && !mem.has('sk.vault.categoryCounts'));
  check('valid category counts round-trip',
    vc.writeVaultCategoryCounts({ identity: 1, insurance: 2, vehicle: 3, other: 4 }) &&
    vc.readVaultCategoryCounts().other === 4);
  const oldSort = { folderSort: 'count' };
  check('legacy count folder sort migrates to recent',
    vc.migrateVaultFolderSort(oldSort) && oldSort.folderSort === 'recent');
  const badSort = { folderSort: 'unsupported' };
  check('invalid folder sort falls back to title/name',
    vc.migrateVaultFolderSort(badSort) && badSort.folderSort === 'name');

  // Folder activity uses latest contained-note edit, excludes deleted notes, falls back to creation date.
  const folderSettings = { folderSort: 'recent' };
  const folderNotes = [
    { folder: 'many', updatedAt: 10 }, { folder: 'many', updatedAt: 20 },
    { folder: 'few', updatedAt: 30 }, { folder: 'few', updatedAt: 999, deleted: true }
  ];
  const fc = makeContext({
    FOLDER_SORTS: ['name', 'recent', 'color'], NCOLORS: 5,
    locale: () => 'en', curSettings: () => folderSettings,
    NOTES: () => folderNotes, folderName: f => f.name,
    folderColorIdx: f => f.color == null ? -1 : f.color
  });
  load(fc, region('function folderSort(sc)', 'function folderNoteView(sc)'));
  load(fc, region('function sortFolderCollection(list)', 'function renderFolderHub()'));
  const folders = [
    { id: 'many', name: 'Many', createdAt: 1 },
    { id: 'few', name: 'Few', createdAt: 2 },
    { id: 'empty', name: 'Empty', createdAt: 25 }
  ];
  fc.sortFolderCollection(folders);
  check('folder recent sort follows latest contained-note edit, not note count',
    folders.map(f => f.id).join(',') === 'few,empty,many');

  // Home filters / recent sort and active collection boundaries.
  const homeNotes = [
    { id: 'old', type: 'note', folder: '', updatedAt: 10, createdAt: 1, color: 4, title: 'Old', content: 'memo', items: [], sortIndex: 3 },
    { id: 'new', type: 'check', folder: 'folder-a', updatedAt: 100, createdAt: 2, color: 1, title: 'New', content: '', items: [{ text: 'task' }], sortIndex: 2 },
    { id: 'middle', type: 'note', folder: '', updatedAt: 50, createdAt: 3, color: 2, title: 'Middle', content: 'memo', items: [], sortIndex: 1 },
    { id: 'dead', type: 'check', folder: '', updatedAt: 999, createdAt: 4, color: 0, title: 'Dead', content: '', items: [], deleted: true, sortIndex: 0 }
  ];
  const ui = { search: '', trash: false, folder: '', nofolder: false, vault: false, homeFilter: 'recent' };
  const hc = makeContext({ ui, NOTES: () => homeNotes, curSettings: () => ({ sort: 'color' }), plain: x => x || '', locale: () => 'en' });
  load(hc, region('function visibleNotes(){', "$('#homeFilters')"));
  check('Recent home filter sorts active notes by last edit with no age cutoff',
    hc.visibleNotes().map(n => n.id).join(',') === 'new,middle,old');
  ui.homeFilter = 'checklist';
  check('Checklist home filter includes only active checklists', hc.visibleNotes().map(n => n.id).join(',') === 'new');
  ui.homeFilter = 'all'; ui.nofolder = true;
  check('Notes collection excludes folder-contained notes', hc.visibleNotes().map(n => n.id).join(',') === 'middle,old');
  ui.folder = 'folder-a'; ui.nofolder = false; ui.homeFilter = 'checklist';
  check('Folder context remains scoped to the selected folder, not home filters', hc.visibleNotes().map(n => n.id).join(',') === 'new');
  ui.folder = ''; ui.trash = true;
  check('Trash filter continues to return deleted items only', hc.visibleNotes().map(n => n.id).join(',') === 'dead');

  // Start-screen mappings and current-filter preservation guard.
  const startUi = { folder: 'stale', nofolder: false, homeFilter: 'stale' };
  const S = { settings: { startScreen: 'recent' } };
  const sc = makeContext({ ui: startUi, S, validStartScreen: v => ['all', 'notes', 'folders', 'recent', 'checklist'].includes(String(v)) });
  load(sc, region('function applyStartScreenDefaults(){', 'const START_SCREEN='));
  check('Recent start screen selects Recent filter and clears folder state',
    sc.applyStartScreenDefaults() === 'recent' && startUi.homeFilter === 'recent' && startUi.folder === '' && startUi.nofolder === true);
  S.settings.startScreen = 'all';
  check('All start screen restores all-notes collection',
    sc.applyStartScreenDefaults() === 'all' && startUi.homeFilter === 'all' && startUi.nofolder === false);
  check('settings preserve current home filter unless start selection changes', script.includes('if(startChanged)ui.homeFilter='));

  // Quota cleanup preserves newest-first order for the retention algorithm.
  const bmem = new Map();
  const BSTORE = { getItem: k => bmem.has(k) ? bmem.get(k) : null, setItem: (k, v) => bmem.set(k, String(v)), removeItem: k => bmem.delete(k) };
  const bc = makeContext({ STORE: BSTORE });
  load(bc, region('function pruneOldestBackups(n)', 'function toast('));
  bmem.set('sk.backups', JSON.stringify([{ at: 300, id: 'new' }, { at: 100, id: 'old' }, { at: 200, id: 'mid' }]));
  check('quota pruning drops oldest backup and keeps newest-first ordering',
    bc.pruneOldestBackups(1) && JSON.parse(bmem.get('sk.backups')).map(x => x.at).join(',') === '300,200');
  const now = Date.UTC(2026, 11, 1);
  class FixedDate extends Date { constructor(...a) { super(...(a.length ? a : [now])); } static now() { return now; } }
  const rc = makeContext({ Date: FixedDate });
  load(rc, region('function trimBackupHistory(list)', 'function saveLocalBackup('));
  const DAY = 864e5;
  const history = Array.from({ length: 60 }, (_, i) => ({ at: now - i * DAY, id: i }));
  const kept = rc.trimBackupHistory(history);
  check('backup retention keeps newest eight and stays within the 19-copy policy',
    kept.slice(0, 8).map(x => x.id).join(',') === '0,1,2,3,4,5,6,7' && kept.length <= 19);

  // Backup file holds the encrypted Vault envelope only, not count metadata.
  const vault = {
    encrypted: true, format: 3, auth: { salt: 's', hash: 'h' },
    _blob: { __enc: 1, fmt: 3, iv: 'iv', ct: 'ciphertext', auth: { salt: 's', hash: 'h' } },
    categoryCounts: { identity: 2, insurance: 1, vehicle: 0, other: 3 }
  };
  const bs = makeContext({
    VLT: vault, S: { notes: [{ id: 'normal', title: 'regular' }], folders: [{ id: 'f', name: 'Folder', createdAt: 1, deleted: false }] },
    PL: { all: () => ({}) }
  });
  load(bs, region('function vaultSnapshotForBackup(){', 'function validVaultSnapshot(v)'));
  const backup = bs.buildBackup();
  check('backup includes ciphertext snapshot but excludes Vault count metadata',
    backup.vault && backup.vault.blob.ct === 'ciphertext' && !('categoryCounts' in backup) && !JSON.stringify(backup).includes('identity'));

  // Snapshot signatures detect photo/Vault changes but contain no note plaintext.
  const state = { notes: [{ id: 'secret-id', title: 'CONFIDENTIAL BODY', content: 'CONFIDENTIAL BODY' }], folders: [], photos: { a: 'uri1' }, blob: { ct: 'cipher1' } };
  const vaultState = { _blob: state.blob, format: 3 };
  const snapCtx = makeContext({ S: { notes: state.notes, folders: state.folders }, PL: { all: () => state.photos }, VLT: vaultState });
  load(snapCtx, region('function canonicalSnapshotJson(value)', 'function autoSnapshot(force)'));
  const sig1 = snapCtx.snapSig();
  check('snapshot signature is a fixed-length digest and excludes note plaintext', /^v2:[0-9a-f]{32}$/.test(sig1) && !sig1.includes('CONFIDENTIAL'));
  state.photos = { a: 'uri2' };
  const sig2 = snapCtx.snapSig();
  check('snapshot signature changes when photo references change', sig1 !== sig2);
  vaultState._blob = { ct: 'cipher2' };
  const sig3 = snapCtx.snapSig();
  check('snapshot signature changes when Vault ciphertext changes', sig2 !== sig3);

  // Exercise the actual v9 split-KDF and legacy-format verification with WebCrypto.
  const kctx = makeContext({ PBKDF2_ITER: 210000 });
  load(kctx, region('function b64ToBuf(b)', 'function validVaultCategoryCounts'));
  load(kctx, region('async function pbkdf2Bits(pin,saltB64,bits)', 'async function aesEncrypt(key,plainText)'));
  load(kctx, region('async function aesEncrypt(key,plainText)', '/* 타이밍 공격 완화용 상수시간 비교 */'));
  load(kctx, region('function eqConst(a,b)', '/* ═══════════════ 해시 (구버전 호환용) ═══════════════ */'));
  const salt = btoa(String.fromCharCode(...new Uint8Array(16).fill(7)));
  const material = await kctx.deriveVaultMaterial('v9-password-strong', salt);
  const auth = { v: 2, kdf: 'PBKDF2-SHA256-SPLIT', iter: 210000, salt, hash: material.verifier };
  const verified = await kctx.verifyVaultPassword('v9-password-strong', auth, 3);
  check('split PBKDF2 verifier accepts correct password and returns separate AES key',
    !!verified && verified.needsUpgrade === false && material.verifier.length === 64);
  check('split PBKDF2 verifier rejects wrong password', await kctx.verifyVaultPassword('incorrect', auth, 3) === null);
  const encrypted = await kctx.aesEncrypt(verified.key, '{"notes":[{"category":"other"}]}');
  check('AES-GCM ciphertext round-trips with the verified key',
    await kctx.aesDecrypt(verified.key, encrypted) === '{"notes":[{"category":"other"}]}');
  const legacyHash = await kctx.pinHash('legacy-password', salt);
  const legacyKey = await kctx.pinKey('legacy-password', salt);
  const legacyCipher = await kctx.aesEncrypt(legacyKey, 'legacy vault payload');
  const legacyAuth = { v: 1, kdf: 'PBKDF2-SHA256', iter: 210000, salt, hash: legacyHash };
  const legacyVerified = await kctx.verifyVaultPassword('legacy-password', legacyAuth, 2);
  check('legacy PBKDF2 envelope verifies for migration and decrypts old ciphertext',
    !!legacyVerified && legacyVerified.needsUpgrade && await kctx.aesDecrypt(legacyVerified.key, legacyCipher) === 'legacy vault payload');

  // Reauthentication and category-storage contract checks.
  check('no raw Vault session key is persisted; init clears the legacy session',
    !script.includes("STORE.setItem('sk.vault.session'") && script.includes('this.clearSession();this.load();'));
  check('new Vault notes default to Other', script.includes("if(ui.vault)n.category='other';"));
  check('Vault encrypted payload includes note data and omits count metadata',
    script.includes('photolinks:this.photolinks||{}') && !script.includes('categoryCounts:this.categoryCounts'));
  check('failed category metadata write removes stale counts and warns',
    script.includes('STORE.removeItem(VAULT_CATEGORY_COUNTS_KEY)') && script.includes('locked category counts could not be updated'));
  check('folder activity implementation reads note updatedAt, not count',
    script.includes('const at=Number(n.updatedAt)||0;if(at>(latest.get(n.folder)||0))latest.set(n.folder,at)'));

  console.log(`\n${passed} focused checks passed.`);
})().catch(err => { console.error(err.stack || err); process.exit(1); });
