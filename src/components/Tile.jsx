import React from 'react';

export default function Tile({
  tile,
  row,
  col,
  isSelected,
  isHinted,
  isMismatch,
  isMatching,
  isSwapMode,
  onSelect,
}) {
  if (!tile) {
    return <div className="tile-slot empty" aria-hidden="true" />;
  }

  const classes = [
    'tile-btn',
    isSelected ? 'selected' : '',
    isHinted ? 'hinted' : '',
    isMismatch ? 'mismatch' : '',
    isMatching ? 'matching' : '',
    isSwapMode ? 'swap-target' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={classes}
      style={{
        '--tile-bg': tile.bg,
        '--tile-accent': tile.accent,
      }}
      onClick={() => onSelect(row, col)}
      aria-label={`${tile.label} (hàng ${row + 1}, cột ${col + 1})`}
      aria-pressed={isSelected}
    >
      <span className="tile-icon" aria-hidden="true">
        {tile.icon}
      </span>
    </button>
  );
}
