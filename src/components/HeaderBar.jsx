import React from 'react';
import { THEMES } from '../data/themes';

export default function HeaderBar({
  themeId,
  onChangeTheme,
  levelConfig,
  soundEnabled,
  onToggleSound,
}) {
  return (
    <header className="header-bar">
      <div className="brand">
        <span className="brand-logo" aria-hidden="true">
          {THEMES[themeId]?.badge || '🐾'}
        </span>
        <div>
          <div className="brand-title-row">
            <h1 className="brand-title">Nối Hình Onet</h1>
            <span className="level-badge">Level {levelConfig.level}</span>
            <span
              className="shift-badge"
              title={levelConfig.shiftMode.description}
            >
              {levelConfig.shiftMode.icon} {levelConfig.shiftMode.name}
            </span>
          </div>
          <p className="brand-subtitle">
            Bảng {levelConfig.rows}×{levelConfig.cols} · {levelConfig.shiftMode.description}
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
