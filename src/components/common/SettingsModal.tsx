import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Keyboard } from 'lucide-react';
import { AppSettings } from '../../utils/settingsStorage';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdateSettings: (newSettings: AppSettings) => void;
  onOpenShortcuts: () => void;
  shortcutsKeyLabel?: string;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  onOpenShortcuts,
  shortcutsKeyLabel = '/',
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleToggleDisplayMode = (mode: 'single' | 'continuous') => {
    onUpdateSettings({
      ...settings,
      displayMode: mode,
    });
  };

  const handleToggleAutoAdvance = () => {
    onUpdateSettings({
      ...settings,
      autoAdvanceOnSubmit: !settings.autoAdvanceOnSubmit,
    });
  };

  const handleToggleExplanations = () => {
    onUpdateSettings({
      ...settings,
      showExplanationsImmediately: !settings.showExplanationsImmediately,
    });
  };

  const modalContent = (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/35 backdrop-blur-xs p-4 overscroll-contain"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-modal-title"
        className="relative bg-[var(--surface-primary)] rounded-2xl border border-[var(--border-hairline)] max-w-md w-full max-h-[90dvh] overflow-y-auto p-6 text-[var(--ink-primary)] shadow-[0_20px_48px_rgba(15,23,42,0.16)] space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--border-hairline)]">
          <div>
            <h2 id="settings-modal-title" className="type-heading text-[var(--ink-primary)]">
              Cài đặt học tập
            </h2>
            <p className="type-sm text-[var(--ink-muted)] mt-1">
              Tùy chỉnh chế độ đọc và phản hồi khi làm bài.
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

        {/* Settings Controls */}
        <div className="space-y-5">
          {/* Display Mode Segmented Control */}
          <div className="space-y-2">
            <span className="block type-sm font-semibold text-[var(--ink-primary)]">
              Chế độ hiển thị câu hỏi
            </span>
            <div
              role="radiogroup"
              aria-label="Chế độ hiển thị câu hỏi"
              className="grid grid-cols-2 p-1 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-hairline)]"
            >
              <button
                type="button"
                role="radio"
                aria-checked={settings.displayMode === 'single'}
                onClick={() => handleToggleDisplayMode('single')}
                className={`py-2 px-3 rounded-lg type-sm font-semibold transition-colors duration-150 ease-out whitespace-nowrap ${
                  settings.displayMode === 'single'
                    ? 'bg-[var(--surface-primary)] text-[var(--ink-primary)] shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                Từng câu một
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={settings.displayMode === 'continuous'}
                onClick={() => handleToggleDisplayMode('continuous')}
                className={`py-2 px-3 rounded-lg type-sm font-semibold transition-colors duration-150 ease-out whitespace-nowrap ${
                  settings.displayMode === 'continuous'
                    ? 'bg-[var(--surface-primary)] text-[var(--ink-primary)] shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                Cuộn liên tục
              </button>
            </div>
            <p className="type-sm text-[var(--ink-muted)]">
              {settings.displayMode === 'single'
                ? 'Tập trung hoàn toàn vào một câu hỏi mỗi lần xem.'
                : 'Hiển thị nối tiếp theo từng cụm 15 câu hỏi để đọc nhanh.'}
            </p>
          </div>

          {/* Toggle 1: Auto advance */}
          <div className="flex items-center justify-between gap-4 py-4 border-t border-[var(--border-hairline)]">
            <div>
              <span className="block type-body font-medium text-[var(--ink-primary)]">
                Tự động chuyển câu kế tiếp
              </span>
              <span className="block type-sm text-[var(--ink-muted)]">
                Chuyển câu sau 1,5 giây khi nộp trắc nghiệm.
              </span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.autoAdvanceOnSubmit}
              aria-label="Tự động chuyển câu kế tiếp"
              onClick={handleToggleAutoAdvance}
              className={`w-11 h-6 flex items-center rounded-full p-0.5 shrink-0 transition-colors duration-200 ease-out ${
                settings.autoAdvanceOnSubmit ? 'bg-[var(--accent-primary)]' : 'bg-[var(--border-strong)]'
              }`}
            >
              <span
                className={`bg-white w-5 h-5 rounded-full shadow-xs transition-transform duration-200 ease-out ${
                  settings.autoAdvanceOnSubmit ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Toggle 2: Show explanations immediately */}
          <div className="flex items-center justify-between gap-4 py-4 border-y border-[var(--border-hairline)]">
            <div>
              <span className="block type-body font-medium text-[var(--ink-primary)]">
                Hiển thị sẵn giải thích pháp lý
              </span>
              <span className="block type-sm text-[var(--ink-muted)]">
                Xem căn cứ điều luật ngay trong chế độ cuộn liên tục.
              </span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.showExplanationsImmediately}
              aria-label="Hiển thị sẵn giải thích pháp lý"
              onClick={handleToggleExplanations}
              className={`w-11 h-6 flex items-center rounded-full p-0.5 shrink-0 transition-colors duration-200 ease-out ${
                settings.showExplanationsImmediately ? 'bg-[var(--accent-primary)]' : 'bg-[var(--border-strong)]'
              }`}
            >
              <span
                className={`bg-white w-5 h-5 rounded-full shadow-xs transition-transform duration-200 ease-out ${
                  settings.showExplanationsImmediately ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Shortcuts Trigger */}
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenShortcuts();
            }}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] text-[var(--ink-primary)] transition-colors duration-150 ease-out"
          >
            <span className="flex items-center gap-2.5 type-sm font-medium">
              <Keyboard className="w-4 h-4 text-[var(--ink-muted)]" />
              <span>Xem bảng phím tắt học tập</span>
            </span>
            <kbd className="px-2 py-0.5 type-sm font-semibold text-[var(--ink-secondary)] bg-[var(--surface-primary)] border border-[var(--border-hairline)] rounded-md tabular-nums">
              {shortcutsKeyLabel}
            </kbd>
          </button>
        </div>

        {/* Footer */}
        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white type-sm font-semibold transition-colors duration-150 ease-out"
          >
            Hoàn tất
          </button>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : modalContent;
};
