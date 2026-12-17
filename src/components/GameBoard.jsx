import React from 'react';
import Tile from './Tile';

function toSvgCoord(pr, pc, rows, cols) {
  let x;
  if (pc === 0) x = 25;
  else if (pc === cols + 1) x = (cols + 1) * 100 - 25;
  else x = pc * 100;

  let y;
  if (pr === 0) y = 25;
  else if (pr === rows + 1) y = (rows + 1) * 100 - 25;
  else y = pr * 100;

  return { x, y };
}

export default function GameBoard({
  board,
  selected,
  hintPair,
  mismatchPair,
  matchingPair,
  activePath,
  swapMode,
  isPaused,
  onSelectTile,
}) {
  const rows = board.length;
  const cols = board[0]?.length || 0;

  const isSamePos = (pos, r, c) => pos && pos.r === r && pos.c === c;

  const svgWidth = (cols + 1) * 100;
  const svgHeight = (rows + 1) * 100;
  const polylinePoints = activePath
    ? activePath
        .map((pt) => {
          const { x, y } = toSvgCoord(pt.pr, pt.pc, rows, cols);
          return `${x},${y}`;
        })
        .join(' ')
    : '';

  return (
    <div className={`board-wrapper ${swapMode ? 'swap-active' : ''}`}>
      <div
        className={`board-grid ${isPaused ? 'blurred' : ''}`}
        style={{
          gridTemplateColumns: `calc(var(--tile-size) * 0.5) repeat(${cols}, var(--tile-size)) calc(var(--tile-size) * 0.5)`,
          gridTemplateRows: `calc(var(--tile-size) * 0.5) repeat(${rows}, var(--tile-size)) calc(var(--tile-size) * 0.5)`,
        }}
        role="grid"
        aria-label="Bảng trò chơi nối hình"
      >
        {/* Hàng viền trên */}
        {Array.from({ length: cols + 2 }).map((_, pc) => (
          <div key={`top-${pc}`} className="board-padding-cell" aria-hidden="true" />
        ))}

        {/* Các hàng nội dung */}
        {board.map((rowArr, r) => (
          <React.Fragment key={`row-${r}`}>
            <div className="board-padding-cell" aria-hidden="true" />
            {rowArr.map((tile, c) => {
              const isSelected = isSamePos(selected, r, c);
              const isHinted =
                hintPair &&
                (isSamePos(hintPair.a, r, c) || isSamePos(hintPair.b, r, c));
              const isMismatch =
                mismatchPair &&
                (isSamePos(mismatchPair.a, r, c) || isSamePos(mismatchPair.b, r, c));
              const isMatching =
                matchingPair &&
                (isSamePos(matchingPair.a, r, c) || isSamePos(matchingPair.b, r, c));

              return (
                <Tile
                  key={tile ? tile.id : `empty-${r}-${c}`}
                  tile={tile}
                  row={r}
                  col={c}
                  isSelected={isSelected}
                  isHinted={isHinted}
                  isMismatch={isMismatch}
                  isMatching={isMatching}
                  isSwapMode={swapMode}
                  onSelect={onSelectTile}
                />
              );
            })}
            <div className="board-padding-cell" aria-hidden="true" />
          </React.Fragment>
        ))}

        {/* Hàng viền dưới */}
        {Array.from({ length: cols + 2 }).map((_, pc) => (
          <div key={`bottom-${pc}`} className="board-padding-cell" aria-hidden="true" />
        ))}

        {/* Đường nối SVG */}
        {activePath && activePath.length >= 2 && (
          <svg
            className="path-overlay"
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polyline points={polylinePoints} className="path-line-glow" />
            <polyline points={polylinePoints} className="path-line" />
          </svg>
        )}
      </div>
    </div>
  );
}
