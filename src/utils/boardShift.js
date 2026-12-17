/**
 * Xử lý dịch chuyển (sụt) các ô còn lại trên bảng sau khi nối thành công 1 cặp.
 */

function compactNonNull(items) {
  return items.filter((item) => item !== null);
}

/**
 * Dịch chuyển toàn bộ bảng theo `shiftModeId`:
 * - 'none': giữ nguyên
 * - 'down': dồn các ô khác null xuống đáy mỗi cột
 * - 'up': dồn các ô khác null lên đỉnh mỗi cột
 * - 'left': dồn các ô khác null sang mép trái mỗi hàng
 * - 'right': dồn các ô khác null sang mép phải mỗi hàng
 * - 'center-in': nửa trái dồn sang phải về giữa, nửa phải dồn sang trái về giữa
 * - 'center-out': nửa trái dồn sang mép trái, nửa phải dồn sang mép phải
 */
export function applyBoardShift(board, shiftModeId) {
  if (!shiftModeId || shiftModeId === 'none') {
    return board;
  }

  const rows = board.length;
  const cols = board[0]?.length || 0;
  const next = Array.from({ length: rows }, () => Array(cols).fill(null));

  if (shiftModeId === 'down') {
    for (let c = 0; c < cols; c++) {
      const colTiles = [];
      for (let r = 0; r < rows; r++) {
        if (board[r][c] !== null) colTiles.push(board[r][c]);
      }
      let writeR = rows - 1;
      for (let i = colTiles.length - 1; i >= 0; i--) {
        next[writeR--][c] = colTiles[i];
      }
    }
    return next;
  }

  if (shiftModeId === 'up') {
    for (let c = 0; c < cols; c++) {
      const colTiles = [];
      for (let r = 0; r < rows; r++) {
        if (board[r][c] !== null) colTiles.push(board[r][c]);
      }
      for (let i = 0; i < colTiles.length; i++) {
        next[i][c] = colTiles[i];
      }
    }
    return next;
  }

  if (shiftModeId === 'left') {
    for (let r = 0; r < rows; r++) {
      const rowTiles = compactNonNull(board[r]);
      for (let i = 0; i < rowTiles.length; i++) {
        next[r][i] = rowTiles[i];
      }
    }
    return next;
  }

  if (shiftModeId === 'right') {
    for (let r = 0; r < rows; r++) {
      const rowTiles = compactNonNull(board[r]);
      let writeC = cols - 1;
      for (let i = rowTiles.length - 1; i >= 0; i--) {
        next[r][writeC--] = rowTiles[i];
      }
    }
    return next;
  }

  const midCol = Math.floor(cols / 2);

  if (shiftModeId === 'center-in') {
    for (let r = 0; r < rows; r++) {
      const leftTiles = compactNonNull(board[r].slice(0, midCol));
      const rightTiles = compactNonNull(board[r].slice(midCol));

      // Nửa trái dồn sát về midCol - 1
      let writeLeft = midCol - 1;
      for (let i = leftTiles.length - 1; i >= 0; i--) {
        next[r][writeLeft--] = leftTiles[i];
      }
      // Nửa phải dồn sát về midCol
      let writeRight = midCol;
      for (let i = 0; i < rightTiles.length; i++) {
        next[r][writeRight++] = rightTiles[i];
      }
    }
    return next;
  }

  if (shiftModeId === 'center-out') {
    for (let r = 0; r < rows; r++) {
      const leftTiles = compactNonNull(board[r].slice(0, midCol));
      const rightTiles = compactNonNull(board[r].slice(midCol));

      // Nửa trái dồn ra mép trái (0..)
      for (let i = 0; i < leftTiles.length; i++) {
        next[r][i] = leftTiles[i];
      }
      // Nửa phải dồn ra mép phải (cols - 1..)
      let writeRight = cols - 1;
      for (let i = rightTiles.length - 1; i >= 0; i--) {
        next[r][writeRight--] = rightTiles[i];
      }
    }
    return next;
  }

  return board;
}
