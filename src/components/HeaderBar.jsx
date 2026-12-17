import React from 'react';
import { THEMES } from '../data/themes';

export default function HeaderBar({
  themeId,
  onChangeTheme,
  levelConfig,
  soundEnabled,
  onToggleSound,
  onOpenMenu,
}) {
  return (
    <header className="header-bar">
      <div className="brand">
        <button
          type="button"
          className="menu-back-btn"
          onClick={onOpenMenu}
          title="Mở Menu chính & Đường Level"
        >
          🏠 Menu
        </button>
        <span className="brand-logo" aria-hidden="true">
          {THEMES[themeId]?.badge || '🐾'}
        </span>
        <div>
          <div className="brand-title-row">
            <h1 className="brand-title">Nối Hình Onet</h1>
            <span className="level-badge">Level {levelConfig.level} / 50</span>
          </div>
          <p className="brand-subtitle">
            Bảng {levelConfig.cols}×{levelConfig.rows} · Tìm 2 hình giống nhau nối tối đa 3 đoạn thẳng
          </p>
        </div>
      </div>

      <div className="controls-group">
        <div className="segmented-control" role="group" aria-label="Chọn bộ hình">
          {Object.values(THEMES).map((theme) => (
            <button
              key={theme.id}
              type="button"
              className={`seg-btn ${themeId === theme.id ? 'active' : ''}`}
              onClick={() => onChangeTheme(theme.id)}
              aria-pressed={themeId === theme.id}
              title={theme.description}
            >
              <span>{theme.badge}</span>
              <span>{theme.name}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          className="icon-btn"
          onClick={onToggleSound}
          aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
          title={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
        >
          {soundEnabled ? '🔊' : '🔇'}
        </button>
      </div>
    </header>
  );
}
