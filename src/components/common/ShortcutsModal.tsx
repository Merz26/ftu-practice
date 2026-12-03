import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, RotateCcw, AlertTriangle, Keyboard } from 'lucide-react';
import {
  ExamPhase,
  PageContext,
  SHORTCUT_CATEGORY_LABELS,
  SHORTCUT_DEFINITION_MAP,
  SHORTCUT_DEFINITIONS,
  ShortcutActionId,
  ShortcutCategory,
  ShortcutConfig,
  assignShortcut,
  countCustomOverrides,
  formatComboLabel,
  formatComboTokens,
  getEffectiveCombo,
  getPageSupportSummary,
  isActionCustomized,
  isActionSupportedOnPage,
  normalizeKeyEvent,
  resetAllShortcuts,
  resetShortcut,
  unbindShortcut,
} from '../../utils/shortcutManager';

interface ShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
  shortcutConfig: ShortcutConfig;
  onUpdateShortcutConfig: (nextConfig: ShortcutConfig) => void;
  activePage: PageContext;
  examStatus?: ExamPhase;
}

interface PendingFeedback {
  actionId: ShortcutActionId;
  type: 'invalid' | 'reserved' | 'conflict';
  message: string;
  combo?: string;
  conflictActionId?: ShortcutActionId;
}

const CATEGORY_ORDER: ShortcutCategory[] = ['navigation', 'study_actions', 'system'];

export const ShortcutsModal: React.FC<ShortcutsModalProps> = ({
  isOpen,
  onClose,
  shortcutConfig,
  onUpdateShortcutConfig,
  activePage,
  examStatus,
}) => {
  const [recordingActionId, setRecordingActionId] = useState<ShortcutActionId | null>(null);
  const [feedback, setFeedback] = useState<PendingFeedback | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setRecordingActionId(null);
      setFeedback(null);
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (recordingActionId) {
        e.preventDefault();
        e.stopPropagation();

        if (e.key === 'Escape') {
          setRecordingActionId(null);
          return;
        }

        const combo = normalizeKeyEvent(e);
        if (!combo) {
          // Ignore lone modifier presses while waiting for the primary key
          return;
        }

        const { config: nextConfig, result } = assignShortcut(
          shortcutConfig,
          recordingActionId,
          combo,
          { resolveConflict: 'reject' }
        );

        if (result.ok) {
          onUpdateShortcutConfig(nextConfig);
          setRecordingActionId(null);
          setFeedback(null);
        } else {
          setFeedback({
            actionId: recordingActionId,
            type: result.reason || 'invalid',
            message: result.message || 'Không thể gán tổ hợp phím này.',
            combo: result.combo,
            conflictActionId: result.conflictActionId,
          });
          if (result.reason === 'conflict') {
            setRecordingActionId(null);
          }
        }
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [isOpen, recordingActionId, shortcutConfig, onUpdateShortcutConfig, onClose]);

  if (!isOpen) return null;

  const customCount = countCustomOverrides(shortcutConfig);
  const pageSummary = getPageSupportSummary(activePage, examStatus);

  const handleToggleEnabled = () => {
    onUpdateShortcutConfig({
      ...shortcutConfig,
      enabled: !shortcutConfig.enabled,
    });
    setFeedback(null);
    setRecordingActionId(null);
  };

  const handleStartRecording = (actionId: ShortcutActionId) => {
    setFeedback(null);
    setRecordingActionId((prev) => (prev === actionId ? null : actionId));
  };

  const handleResolveConflict = (mode: 'swap' | 'unbind') => {
    if (!feedback || feedback.type !== 'conflict' || !feedback.combo) return;
    const { config: nextConfig, result } = assignShortcut(
      shortcutConfig,
      feedback.actionId,
      feedback.combo,
      { resolveConflict: mode }
    );
    if (result.ok) {
      onUpdateShortcutConfig(nextConfig);
      setFeedback(null);
      setRecordingActionId(null);
    }
  };

  const handleResetSingle = (actionId: ShortcutActionId) => {
    onUpdateShortcutConfig(resetShortcut(shortcutConfig, actionId));
    setFeedback(null);
    if (recordingActionId === actionId) {
      setRecordingActionId(null);
    }
  };

  const handleUnbindSingle = (actionId: ShortcutActionId) => {
    onUpdateShortcutConfig(unbindShortcut(shortcutConfig, actionId));
    setFeedback(null);
    setRecordingActionId(null);
  };

  const handleResetAll = () => {
    onUpdateShortcutConfig(resetAllShortcuts());
    setFeedback(null);
    setRecordingActionId(null);
  };

  const openShortcutLabel = formatComboLabel(
    getEffectiveCombo('toggle_shortcuts', shortcutConfig)
  );

  const modalContent = (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/35 backdrop-blur-xs p-4 overscroll-contain"
      onClick={() => {
        if (!recordingActionId) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="shortcuts-modal-title"
        className="relative bg-[var(--surface-primary)] rounded-2xl border border-[var(--border-hairline)] max-w-2xl w-full max-h-[88dvh] flex flex-col text-[var(--ink-primary)] shadow-[0_20px_48px_rgba(15,23,42,0.16)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[var(--border-hairline)] shrink-0">
          <div className="space-y-1">
            <h2 id="shortcuts-modal-title" className="type-heading text-[var(--ink-primary)]">
              Quản lý phím tắt bàn phím
            </h2>
            <p className="type-sm text-[var(--ink-muted)]">
              Nhấn vào tổ hợp phím bất kỳ để gán lại cục bộ. Các phím hệ thống của trình duyệt được tự động bảo vệ.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] flex items-center justify-center transition-colors duration-150 ease-out shrink-0"
            aria-label="Đóng"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Context & Custom Mapping Switch Bar */}
        <div className="px-6 py-3.5 bg-[var(--surface-subtle)] border-b border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <div className="space-y-0.5 min-w-0">
            <div className="type-sm font-semibold text-[var(--ink-primary)] tabular-nums">
              Trang hiện tại: {pageSummary.pageLabel} ({pageSummary.supportedCount}/{pageSummary.totalCount} thao tác hoạt động)
            </div>
            <p className="type-sm text-[var(--ink-muted)]">
              {pageSummary.statusNote}
            </p>
          </div>

          <label className="inline-flex items-center gap-2.5 shrink-0 cursor-pointer select-none">
            <span className="type-sm font-medium text-[var(--ink-secondary)]">
              Áp dụng phím tùy chỉnh
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={shortcutConfig.enabled}
              onClick={handleToggleEnabled}
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-150 ease-out ${
                shortcutConfig.enabled
                  ? 'bg-[var(--accent-primary)]'
                  : 'bg-slate-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform duration-150 ease-out ${
                  shortcutConfig.enabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </label>
        </div>

        {/* Validation / Conflict Feedback Banner */}
        {feedback && (
          <div
            role="alert"
            className={`px-6 py-3.5 border-b border-[var(--border-hairline)] shrink-0 ${
              feedback.type === 'conflict'
                ? 'bg-[var(--semantic-warn-bg)] text-[var(--semantic-warn)]'
                : 'bg-[var(--semantic-danger-bg)] text-[var(--semantic-danger)]'
            }`}
          >
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
              <div className="space-y-2 flex-1 min-w-0">
                <p className="type-sm font-medium">{feedback.message}</p>
                {feedback.type === 'conflict' && feedback.conflictActionId && (
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleResolveConflict('swap')}
                      className="px-3 py-1.5 rounded-lg bg-[var(--surface-primary)] border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)] type-sm font-semibold transition-colors duration-150 ease-out"
                    >
                      Hoán đổi phím
                    </button>
                    <button
                      type="button"
                      onClick={() => handleResolveConflict('unbind')}
                      className="px-3 py-1.5 rounded-lg bg-[var(--surface-primary)] border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--semantic-danger)] type-sm font-semibold transition-colors duration-150 ease-out"
                    >
                      Gán và gỡ phím cũ
                    </button>
                    <button
                      type="button"
                      onClick={() => setFeedback(null)}
                      className="px-2.5 py-1.5 rounded-lg text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] type-sm font-medium transition-colors duration-150 ease-out"
                    >
                      Hủy
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Scrollable Action Groups */}
        <div className="overflow-y-auto px-6 py-5 space-y-6 flex-1">
          {CATEGORY_ORDER.map((category) => {
            const defs = SHORTCUT_DEFINITIONS.filter((d) => d.category === category);
            return (
              <section key={category} className="space-y-2">
                <h3 className="type-sm font-semibold text-[var(--ink-primary)] font-body">
                  {SHORTCUT_CATEGORY_LABELS[category]}
                </h3>
                <div className="divide-y divide-[var(--border-hairline)]/80 border-t border-[var(--border-hairline)]">
                  {defs.map((def) => {
                    const effectiveCombo = getEffectiveCombo(def.id, shortcutConfig);
                    const customized = isActionCustomized(def.id, shortcutConfig);
                    const isRecording = recordingActionId === def.id;
                    const supportedHere = isActionSupportedOnPage(def.id, activePage, examStatus);
                    const tokens = formatComboTokens(effectiveCombo);

                    return (
                      <div
                        key={def.id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3"
                      >
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                            <span
                              className={`type-body font-medium ${
                                supportedHere
                                  ? 'text-[var(--ink-primary)]'
                                  : 'text-[var(--ink-muted)]'
                              }`}
                            >
                              {def.label}
                            </span>
                            {!supportedHere && (
                              <span className="type-sm text-[var(--ink-muted)]">
                                · Không áp dụng ở trang này
                              </span>
                            )}
                          </div>
                          <p className="type-sm text-[var(--ink-muted)]">
                            {def.description}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                          {isRecording && (
                            <button
                              type="button"
                              onClick={() => handleUnbindSingle(def.id)}
                              className="px-2 py-1 rounded-lg type-sm font-medium text-[var(--semantic-danger)] hover:bg-[var(--semantic-danger-bg)] transition-colors duration-150 ease-out"
                            >
                              Bỏ gán
                            </button>
                          )}

                          {customized && !isRecording && (
                            <button
                              type="button"
                              onClick={() => handleResetSingle(def.id)}
                              className="px-2 py-1 rounded-lg type-sm font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] transition-colors duration-150 ease-out"
                              title={`Đặt lại về mặc định (${formatComboLabel(def.defaultCombo)})`}
                            >
                              Mặc định
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => handleStartRecording(def.id)}
                            disabled={!shortcutConfig.enabled}
                            aria-label={`Đổi phím tắt cho ${def.label}`}
                            className={`inline-flex items-center justify-center gap-1 min-w-[96px] px-3 py-1.5 rounded-lg border type-sm font-semibold tabular-nums transition-colors duration-150 ease-out ${
                              isRecording
                                ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                                : !shortcutConfig.enabled
                                ? 'border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--ink-muted)] opacity-60 cursor-not-allowed'
                                : customized
                                ? 'border-[var(--accent-border)] bg-[var(--accent-soft)]/60 text-[var(--accent-primary)] hover:border-[var(--accent-primary)]'
                                : 'border-[var(--border-hairline)] bg-[var(--surface-subtle)] text-[var(--ink-primary)] hover:border-[var(--ink-muted)]'
                            }`}
                          >
                            {isRecording ? (
                              <>
                                <Keyboard className="w-3.5 h-3.5" />
                                <span>Nhấn phím...</span>
                              </>
                            ) : tokens.length > 0 ? (
                              tokens.map((token, idx) => (
                                <React.Fragment key={`${def.id}-${token}-${idx}`}>
                                  {idx > 0 && (
                                    <span className="text-[var(--ink-muted)] font-normal">+</span>
                                  )}
                                  <span>{token}</span>
                                </React.Fragment>
                              ))
                            ) : (
                              <span className="text-[var(--ink-muted)] font-normal">Chưa gán</span>
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}

          {/* Policy summary note */}
          <div className="pt-3 border-t border-[var(--border-hairline)] space-y-1">
            <h3 className="type-sm font-semibold text-[var(--ink-primary)] font-body">
              Quy tắc ưu tiên và xử lý ngoại lệ
            </h3>
            <p className="type-sm text-[var(--ink-muted)]">
              Phím tùy chỉnh được lưu cục bộ trên trình duyệt này và luôn ưu tiên hơn phím mặc định. Khi con trỏ nằm trong ô nhập liệu, hộp thoại đang mở, hoặc ở trang không hỗ trợ thao tác tương ứng, phím bấm sẽ trả về hành vi gốc của trang.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleResetAll}
              disabled={customCount === 0 && shortcutConfig.enabled}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border type-sm font-medium tabular-nums transition-colors duration-150 ease-out ${
                customCount > 0 || !shortcutConfig.enabled
                  ? 'border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]'
                  : 'border-transparent text-[var(--ink-muted)] opacity-50 cursor-not-allowed'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>
                Khôi phục mặc định{customCount > 0 ? ` (${customCount})` : ''}
              </span>
            </button>
            <span className="hidden md:inline type-sm text-[var(--ink-muted)] tabular-nums">
              {recordingActionId
                ? 'Nhấn Esc để hủy ghi phím'
                : `Mở lại bằng phím ${openShortcutLabel}`}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white type-sm font-semibold transition-colors duration-150 ease-out"
          >
            Xong
          </button>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : modalContent;
};
