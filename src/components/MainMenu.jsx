import React from 'react';
import { THEMES } from '../data/themes';
import { TOTAL_LEVELS, getLevelConfig } from '../data/levels';

const NODES_PER_ROW = 5;

function getMilestoneIcon(level) {
  if (level === TOTAL_LEVELS) return '👑';
  if (level % 10 === 0) return '🏆';
  return '🚩';
}

export default function MainMenu({
  themeId,
  onChangeTheme,
  maxUnlockedLevel,
  currentLevel,
  hasActiveGame,
  onResumeCurrent,
  onSelectLevel,
}) {
  const levels = Array.from({ length: TOTAL_LEVELS }, (_, i) =>
    getLevelConfig(i + 1)
  );

  // Chia 50 level thành các hàng 5 ô để tạo đường đi uốn lượn (trái->phải rồi phải->trái)
  const rows = [];
  for (let i = 0; i < levels.length; i += NODES_PER_ROW) {
    const slice = levels.slice(i, i + NODES_PER_ROW);
    const rowIndex = i / NODES_PER_ROW;
    const isReversed = rowIndex % 2 === 1;
    rows.push({
      rowIndex,
      isReversed,
      items: isReversed ? [...slice].reverse() : slice,
    });
  }

  return (
    <div className="menu-shell">
      <div className="menu-container">
        <section className="menu-hero">
          <div className="menu-hero-info">
            <span className="menu-eyebrow">🐾 Nối Hình Onet · 50 Cấp Độ</span>
            <h1 className="menu-title">Menu Chính &amp; Đường Level</h1>
            <p className="menu-subtitle">
              Bảng chuẩn 16×8 · 10 phút/ván · Vượt qua 50 màn chơi và các cột mốc thử thách!
            </p>
          </div>

          <div className="menu-hero-actions">
            {hasActiveGame && (
              <button
                type="button"
                className="primary-btn menu-cta"
                onClick={onResumeCurrent}
              >
                ▶ Quay lại Level {currentLevel}
              </button>
            )}
            <button
              type="button"
              className={hasActiveGame ? 'secondary-btn menu-cta' : 'primary-btn menu-cta'}
              onClick={() => onSelectLevel(Math.min(maxUnlockedLevel, TOTAL_LEVELS))}
            >
              🚀 Chơi Level {Math.min(maxUnlockedLevel, TOTAL_LEVELS)}
            </button>
          </div>
        </section>

        <section className="menu-card">
          <h2 className="menu-section-title">🎨 Chọn giao diện ô hình</h2>
          <div className="theme-grid">
            {Object.values(THEMES).map((theme) => (
              <button
                key={theme.id}
                type="button"
                className={`theme-option ${themeId === theme.id ? 'active' : ''}`}
                onClick={() => onChangeTheme(theme.id)}
              >
                <span className="theme-option-badge" aria-hidden="true">
                  {theme.badge}
                </span>
                <div className="theme-option-text">
                  <strong>{theme.name}</strong>
                  <span>{theme.description}</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="menu-card roadmap-card">
          <div className="roadmap-header">
            <h2 className="menu-section-title">🗺️ Hành trình 50 Level</h2>
            <p className="menu-hint">
              Đã mở khóa: <strong>Level {Math.min(maxUnlockedLevel, TOTAL_LEVELS)}/{TOTAL_LEVELS}</strong> · Nhấn vào bất kỳ Level nào đã mở để chơi lại.
            </p>
          </div>

          <div className="roadmap-scroll">
            <div className="winding-path">
              {rows.map((row) => {
                const isLastRow = row.rowIndex === rows.length - 1;
                const turnSide = row.isReversed ? 'left' : 'right';
                const turnLevel = row.isReversed
                  ? row.items[0].level
                  : row.items[row.items.length - 1].level;
                const isTurnUnlocked = turnLevel < maxUnlockedLevel;

                return (
                  <div key={`path-row-${row.rowIndex}`} className="winding-row-wrap">
                    <div className={`winding-row ${row.isReversed ? 'rtl' : 'ltr'}`}>
                      {row.items.map((cfg, idx) => {
                        const isCompleted = cfg.level < maxUnlockedLevel;
                        const isCurrent = cfg.level === maxUnlockedLevel;
                        const isLocked = cfg.level > maxUnlockedLevel;

                        const nodeClass = [
                          'path-node',
                          cfg.isMilestone ? 'milestone' : '',
                          isCompleted ? 'completed' : '',
                          isCurrent ? 'current' : '',
                          isLocked ? 'locked' : '',
                        ]
                          .filter(Boolean)
                          .join(' ');

                        const nextItem = row.items[idx + 1];
                        const segUnlocked =
                          nextItem &&
                          Math.max(cfg.level, nextItem.level) <= maxUnlockedLevel;

                        return (
                          <React.Fragment key={cfg.level}>
                            <button
                              type="button"
                              className={nodeClass}
                              disabled={isLocked}
                              onClick={() => onSelectLevel(cfg.level)}
                              title={
                                isLocked
                                  ? `Hoàn thành Level ${cfg.level - 1} để mở khóa`
                                  : `Chơi Level ${cfg.level}`
                              }
                            >
                              {cfg.isMilestone && (
                                <span className="milestone-tag">
                                  {getMilestoneIcon(cfg.level)} Mốc {cfg.level}
                                </span>
                              )}
                              <span className="path-node-num">Lv.{cfg.level}</span>
                              <span className="path-node-state">
                                {isCompleted ? '✓ Xong' : isCurrent ? '★ Hiện tại' : '🔒 Khóa'}
                              </span>
                            </button>

                            {idx < row.items.length - 1 && (
                              <div
                                className={`path-link-h ${segUnlocked ? 'unlocked' : ''}`}
                                aria-hidden="true"
                              />
                            )}
                          </React.Fragment>
                        );
                      })}
                    </div>

                    {!isLastRow && (
                      <div className={`path-turn-row ${turnSide}`} aria-hidden="true">
                        <div className={`path-link-v ${isTurnUnlocked ? 'unlocked' : ''}`} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
