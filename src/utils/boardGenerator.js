import { findAnyValidPair } from './pathfinding';

/**
 * Xáo trộn mảng tại chỗ bằng thuật toán Fisher-Yates.
 */
function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Tạo bảng chơi mới kích thước rows x cols từ danh sách tilePool.
 * Đảm bảo mọi loại hình đều xuất hiện theo cặp chẵn và bảng khởi tạo luôn có ít nhất 1 nước đi hợp lệ.
 */
export function createBoard(rows, cols, tilePool, distinctTypes) {
  const totalCells = rows * cols;
  if (totalCells % 2 !== 0) {
    throw new Error(`Kích thước bảng (${rows}x${cols}) phải có tổng số ô là số chẵn.`);
  }

  const totalPairs = totalCells / 2;
  const activePool = shuffleArray(tilePool).slice(0, Math.min(distinctTypes, tilePool.length));

  const flatTiles = [];
  for (let i = 0; i < totalPairs; i++) {
    const template = activePool[i % activePool.length];
    flatTiles.push({ ...template, id: `${template.typeId}-${i}-a` });
    flatTiles.push({ ...template, id: `${template.typeId}-${i}-b` });
  }

  for (let attempt = 0; attempt < 20; attempt++) {
    const shuffled = shuffleArray(flatTiles);
    const board = Array.from({ length: rows }, (_, r) =>
      shuffled.slice(r * cols, (r + 1) * cols)
    );
    if (findAnyValidPair(board)) {
      return board;
    }
  }

  return Array.from({ length: rows }, (_, r) =>
    flatTiles.slice(r * cols, (r + 1) * cols)
  );
}

/**
 * Đảo vị trí các ô còn lại trên bảng (giữ nguyên các ô trống null).
 * Thử tối đa 25 lần để đảm bảo sau khi đảo có ít nhất 1 cặp nối được.
 */
export function shuffleRemainingTiles(board) {
  const positions = [];
  const tiles = [];

  for (let r = 0; r < board.length; r++) {
    for (let c = 0; c < board[r].length; c++) {
      if (board[r][c] !== null) {
        positions.push({ r, c });
        tiles.push(board[r][c]);
      }
    }
  }

  if (tiles.length < 2) return board;

  for (let attempt = 0; attempt < 25; attempt++) {
    const shuffledTiles = shuffleArray(tiles);
    const nextBoard = board.map((row) => [...row]);
    positions.forEach((pos, idx) => {
      nextBoard[pos.r][pos.c] = shuffledTiles[idx];
    });
    if (findAnyValidPair(nextBoard)) {
      return nextBoard;
    }
  }

  const fallback = board.map((row) => [...row]);
  const shuffledTiles = shuffleArray(tiles);
  positions.forEach((pos, idx) => {
    fallback[pos.r][pos.c] = shuffledTiles[idx];
  });
  return fallback;
}

/**
 * Đếm số ô còn lại trên bảng.
 */
export function countRemainingTiles(board) {
  let count = 0;
  for (let r = 0; r < board.length; r++) {
    for (let c = 0; c < board[r].length; c++) {
      if (board[r][c] !== null) count++;
    }
  }
  return count;
}
