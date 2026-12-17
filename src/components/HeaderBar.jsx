import React from 'react';
import { THEMES, DIFFICULTIES } from '../data/themes';

export default function HeaderBar({
  themeId,
  onChangeTheme,
  difficultyId,
  onChangeDifficulty,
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
          <h1 className="brand-title">Nối Hình Onet</h1>
          <p className="brand-subtitle">Tìm và nối 2 hình giống nhau tối đa 3 đoạn thẳng</p>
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

        <div className="segmented-control" role="group" aria-label="Chọn độ khó">
          {Object.values(DIFFICULTIES).map((diff) => (
            <button
              key={diff.id}
              type="button"
              className={`seg-btn ${difficultyId === diff.id ? 'active' : ''}`}
              onClick={() => onChangeDifficulty(diff.id)}
            >
              {diff.name} ({diff.rows}×{diff.cols})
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
