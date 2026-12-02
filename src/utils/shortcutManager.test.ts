import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_SHORTCUT_CONFIG,
  SHORTCUT_STORAGE_KEY,
  ShortcutConfig,
  StorageLike,
  assignShortcut,
  clearShortcutConfig,
  countCustomOverrides,
  formatComboLabel,
  getEffectiveCombo,
  getPageSupportSummary,
  getReservedShortcutReason,
  isActionSupportedOnPage,
  isSupportedPageUrl,
  loadShortcutConfig,
  normalizeComboString,
  normalizeKeyEvent,
  resetAllShortcuts,
  resetShortcut,
  resolveActionForEvent,
  saveShortcutConfig,
  unbindShortcut,
  validateShortcutAssignment,
} from './shortcutManager';

function createMemoryStorage(): StorageLike & { store: Map<string, string> } {
  const store = new Map<string, string>();
  return {
    store,
    getItem(key: string) {
      return store.has(key) ? store.get(key)! : null;
    },
    setItem(key: string, value: string) {
      store.set(key, value);
    },
    removeItem(key: string) {
      store.delete(key);
    },
  };
}

test('normalizes keyboard events and combo strings consistently', () => {
  assert.equal(normalizeKeyEvent({ key: 'k' }), 'K');
  assert.equal(normalizeKeyEvent({ key: 'k', altKey: true, shiftKey: true }), 'Alt+Shift+K');
  assert.equal(normalizeKeyEvent({ key: ' ', altKey: true }), 'Alt+Space');
  assert.equal(normalizeKeyEvent({ key: 'Shift', shiftKey: true }), null);
  assert.equal(normalizeKeyEvent({ key: 'Control', ctrlKey: true }), null);
  assert.equal(normalizeComboString('shift + alt + p'), 'Alt+Shift+P');
  assert.equal(formatComboLabel('Alt+ArrowLeft'), 'Alt + ←');
  assert.equal(formatComboLabel(null), 'Chưa gán');
});

test('saves, loads, and persists custom shortcut mappings locally', () => {
  const storage = createMemoryStorage();
  let config: ShortcutConfig = DEFAULT_SHORTCUT_CONFIG;

  const assigned = assignShortcut(config, 'next_question', 'Alt+N');
  assert.equal(assigned.result.ok, true);
  config = assigned.config;

  const assigned2 = assignShortcut(config, 'toggle_bookmark', 'Shift+B');
  assert.equal(assigned2.result.ok, true);
  config = assigned2.config;

  saveShortcutConfig(config, storage);
  assert.ok(storage.store.has(SHORTCUT_STORAGE_KEY));

  const reloaded = loadShortcutConfig(storage);
  assert.equal(getEffectiveCombo('next_question', reloaded), 'Alt+N');
  assert.equal(getEffectiveCombo('toggle_bookmark', reloaded), 'Shift+B');
  assert.equal(getEffectiveCombo('prev_question', reloaded), 'ArrowLeft');
  assert.equal(countCustomOverrides(reloaded), 2);
});

test('sanitizes malformed or tampered localStorage shortcut configs safely', () => {
  const storage = createMemoryStorage();
  storage.setItem(SHORTCUT_STORAGE_KEY, '{not-valid-json');
  assert.deepEqual(loadShortcutConfig(storage), DEFAULT_SHORTCUT_CONFIG);

  // Tampered payload containing reserved browser shortcut and unknown action ID
  storage.setItem(
    SHORTCUT_STORAGE_KEY,
    JSON.stringify({
      version: 1,
      enabled: true,
      overrides: {
        next_question: 'Ctrl+T', // Reserved browser shortcut -> must be dropped
        prev_question: 'Alt+P', // Valid custom shortcut -> preserved
        unknown_action: 'Q', // Unknown action -> ignored
      },
    })
  );

  const loaded = loadShortcutConfig(storage);
  assert.equal(getEffectiveCombo('next_question', loaded), 'ArrowRight');
  assert.equal(getEffectiveCombo('prev_question', loaded), 'Alt+P');
  assert.equal(countCustomOverrides(loaded), 1);
});

test('applies custom shortcuts with precedence and frees old default keys', () => {
  const { config } = assignShortcut(DEFAULT_SHORTCUT_CONFIG, 'next_question', 'N');
  assert.equal(getEffectiveCombo('next_question', config), 'N');

  // Custom key triggers the remapped action on Study page
  assert.equal(
    resolveActionForEvent({ key: 'n' }, config, { page: 'study', url: 'https://example.com/' }),
    'next_question'
  );

  // Old default key no longer triggers next_question
  assert.equal(
    resolveActionForEvent({ key: 'ArrowRight' }, config, { page: 'study', url: 'https://example.com/' }),
    null
  );

  // Pausing custom shortcuts temporarily reverts to defaults without erasing overrides
  const paused: ShortcutConfig = { ...config, enabled: false };
  assert.equal(
    resolveActionForEvent({ key: 'ArrowRight' }, paused, { page: 'study' }),
    'next_question'
  );
  assert.equal(
    resolveActionForEvent({ key: 'n' }, paused, { page: 'study' }),
    null
  );
  assert.equal(countCustomOverrides(paused), 1);
});

test('prioritizes custom bindings over defaults and page-specific over global if overlap exists', () => {
  // Simulate manually constructed config where a custom study action shares a default global key
  const forcedOverlap: ShortcutConfig = {
    version: 1,
    enabled: true,
    overrides: {
      focus_search: '/', // '/' is default for global toggle_shortcuts
    },
  };

  // On study page, custom study binding takes precedence over default global binding
  assert.equal(
    resolveActionForEvent({ key: '/' }, forcedOverlap, { page: 'study' }),
    'focus_search'
  );

  // On review page (where focus_search is unsupported), global toggle_shortcuts still works
  assert.equal(
    resolveActionForEvent({ key: '/' }, forcedOverlap, { page: 'review' }),
    'toggle_shortcuts'
  );
});

test('blocks reserved browser and OS shortcuts from being assigned or intercepted', () => {
  const reservedCombos = [
    'Ctrl+T',
    'Ctrl+W',
    'Ctrl+R',
    'Meta+L',
    'Ctrl+Shift+I',
    'Alt+F4',
    'Alt+ArrowLeft',
    'F5',
    'F12',
    'Tab',
    'Escape',
    'Backspace',
  ];

  for (const combo of reservedCombos) {
    assert.ok(getReservedShortcutReason(combo), `Expected ${combo} to be reserved`);
    const validation = validateShortcutAssignment('next_question', combo, DEFAULT_SHORTCUT_CONFIG);
    assert.equal(validation.ok, false);
    assert.equal(validation.reason, 'reserved');

    const { config: unchanged } = assignShortcut(DEFAULT_SHORTCUT_CONFIG, 'next_question', combo, {
      resolveConflict: 'swap',
    });
    assert.equal(getEffectiveCombo('next_question', unchanged), 'ArrowRight');
  }

  // Runtime dispatch must never intercept reserved combos
  assert.equal(
    resolveActionForEvent({ key: 'r', ctrlKey: true }, DEFAULT_SHORTCUT_CONFIG, { page: 'study' }),
    null
  );
});

test('detects and resolves shortcut conflicts via reject, swap, and unbind', () => {
  // 'R' is already assigned to redo_question by default
  const rejected = assignShortcut(DEFAULT_SHORTCUT_CONFIG, 'toggle_bookmark', 'R', {
    resolveConflict: 'reject',
  });
  assert.equal(rejected.result.ok, false);
  assert.equal(rejected.result.reason, 'conflict');
  assert.equal(rejected.result.conflictActionId, 'redo_question');
  assert.equal(getEffectiveCombo('toggle_bookmark', rejected.config), 'S');

  // Swap exchanges 'S' and 'R' between toggle_bookmark and redo_question
  const swapped = assignShortcut(DEFAULT_SHORTCUT_CONFIG, 'toggle_bookmark', 'R', {
    resolveConflict: 'swap',
  });
  assert.equal(swapped.result.ok, true);
  assert.equal(swapped.result.swappedWith, 'redo_question');
  assert.equal(getEffectiveCombo('toggle_bookmark', swapped.config), 'R');
  assert.equal(getEffectiveCombo('redo_question', swapped.config), 'S');

  // Unbind assigns 'R' to toggle_bookmark and unbinds redo_question cleanly
  const unbound = assignShortcut(DEFAULT_SHORTCUT_CONFIG, 'toggle_bookmark', 'R', {
    resolveConflict: 'unbind',
  });
  assert.equal(unbound.result.ok, true);
  assert.equal(unbound.result.unboundActionId, 'redo_question');
  assert.equal(getEffectiveCombo('toggle_bookmark', unbound.config), 'R');
  assert.equal(getEffectiveCombo('redo_question', unbound.config), null);
});

test('enforces expected behavior on unsupported pages, restricted URLs, editable fields, and open modals', () => {
  // Restricted browser/extension protocols are unsupported
  assert.equal(isSupportedPageUrl('chrome://settings'), false);
  assert.equal(isSupportedPageUrl('about:blank'), false);
  assert.equal(isSupportedPageUrl('edge://extensions'), false);
  assert.equal(isSupportedPageUrl('moz-extension://abc/options.html'), false);
  assert.equal(isSupportedPageUrl('https://study.example.com/?tab=study'), true);

  assert.equal(
    resolveActionForEvent({ key: '/' }, DEFAULT_SHORTCUT_CONFIG, {
      page: 'study',
      url: 'chrome://settings',
    }),
    null
  );

  // Study-only shortcuts do not fire on multiplayer or review pages
  assert.equal(isActionSupportedOnPage('toggle_bookmark', 'study'), true);
  assert.equal(isActionSupportedOnPage('toggle_bookmark', 'multiplayer'), false);
  assert.equal(isActionSupportedOnPage('toggle_bookmark', 'review'), false);

  assert.equal(
    resolveActionForEvent({ key: 's' }, DEFAULT_SHORTCUT_CONFIG, { page: 'review' }),
    null
  );
  assert.equal(
    resolveActionForEvent({ key: 'a' }, DEFAULT_SHORTCUT_CONFIG, { page: 'multiplayer' }),
    null
  );

  // Global navigation shortcuts still work on review and multiplayer pages
  assert.equal(
    resolveActionForEvent({ key: '1', altKey: true }, DEFAULT_SHORTCUT_CONFIG, {
      page: 'review',
    }),
    'switch_tab_study'
  );

  // Exam shortcuts only activate while actively taking an exam
  assert.equal(
    resolveActionForEvent({ key: 'a' }, DEFAULT_SHORTCUT_CONFIG, {
      page: 'exam',
      examStatus: 'config',
    }),
    null
  );
  assert.equal(
    resolveActionForEvent({ key: 'a' }, DEFAULT_SHORTCUT_CONFIG, {
      page: 'exam',
      examStatus: 'taking',
    }),
    'option_a'
  );

  // Editable targets, open modals, and recording mode suppress dispatch
  assert.equal(
    resolveActionForEvent(
      { key: 'a', target: { tagName: 'INPUT' } },
      DEFAULT_SHORTCUT_CONFIG,
      { page: 'study' }
    ),
    null
  );
  assert.equal(
    resolveActionForEvent(
      { key: 'a', target: { tagName: 'DIV', isContentEditable: true } },
      DEFAULT_SHORTCUT_CONFIG,
      { page: 'study' }
    ),
    null
  );
  assert.equal(
    resolveActionForEvent({ key: 'a' }, DEFAULT_SHORTCUT_CONFIG, {
      page: 'study',
      isModalOpen: true,
    }),
    null
  );
  assert.equal(
    resolveActionForEvent({ key: '/' }, DEFAULT_SHORTCUT_CONFIG, {
      page: 'study',
      isRecording: true,
    }),
    null
  );

  const reviewSummary = getPageSupportSummary('review');
  assert.ok(reviewSummary.supportedCount < reviewSummary.totalCount);
});

test('resets individual shortcuts and all shortcuts cleanly to defaults', () => {
  const storage = createMemoryStorage();
  let config = DEFAULT_SHORTCUT_CONFIG;

  // Swap 'toggle_bookmark' (S) and 'redo_question' (R), and unbind 'focus_search'
  config = assignShortcut(config, 'toggle_bookmark', 'R', { resolveConflict: 'swap' }).config;
  config = unbindShortcut(config, 'focus_search');
  saveShortcutConfig(config, storage);

  assert.equal(getEffectiveCombo('toggle_bookmark', config), 'R');
  assert.equal(getEffectiveCombo('redo_question', config), 'S');
  assert.equal(getEffectiveCombo('focus_search', config), null);

  // Resetting redo_question restores 'R' and cleanly unbinds toggle_bookmark (which held 'R')
  const afterSingleReset = resetShortcut(config, 'redo_question');
  assert.equal(getEffectiveCombo('redo_question', afterSingleReset), 'R');
  assert.equal(getEffectiveCombo('toggle_bookmark', afterSingleReset), null);

  // Resetting all clears storage and restores every mapping to default
  const reset = clearShortcutConfig(storage);
  assert.deepEqual(reset, resetAllShortcuts());
  assert.equal(storage.getItem(SHORTCUT_STORAGE_KEY), null);
  assert.equal(getEffectiveCombo('redo_question', reset), 'R');
  assert.equal(getEffectiveCombo('toggle_bookmark', reset), 'S');
  assert.equal(getEffectiveCombo('focus_search', reset), 'K');
  assert.equal(countCustomOverrides(reset), 0);
});
