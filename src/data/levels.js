/**
 * Cấu hình hệ thống 50 Level.
 * - Tất cả các level giữ nguyên kích thước bảng mặc định 16x8 (8 hàng x 16 cột = 128 ô = 64 cặp)
 *   và thời gian 10 phút/ván (600 giây).
 * - Các cơ chế dịch chuyển (sụt) ô được áp dụng ngầm từ Level 3 trở đi và ẩn khỏi giao diện.
 */

export const TOTAL_LEVELS = 50;

export const SHIFT_MODES = {
  none: { id: 'none' },
  down: { id: 'down' },
  up: { id: 'up' },
  left: { id: 'left' },
  right: { id: 'right' },
  'center-in': { id: 'center-in' },
  'center-out': { id: 'center-out' },
};

const SHIFT_ROTATION = [
  'none',
  'down',
  'up',
  'left',
  'right',
  'center-in',
  'center-out',
];

const DEFAULT_BOARD = {
  rows: 8,
  cols: 16,
  distinctTypes: 16,
  timeSeconds: 600,
};

/**
 * Kiểm tra một level có phải cột mốc đặc biệt hay không (mỗi 5 level: 5, 10, ..., 50).
 */
export function isMilestoneLevel(levelNumber) {
  return levelNumber % 5 === 0;
}

/**
 * Trả về cấu hình đầy đủ cho một level (1..50).
 */
export function getLevelConfig(levelNumber) {
  const level = Math.min(TOTAL_LEVELS, Math.max(1, Math.floor(levelNumber)));

  let shiftModeId = 'none';
  if (level >= 3) {
    const idx = (level - 2) % SHIFT_ROTATION.length;
    shiftModeId = SHIFT_ROTATION[idx];
  }

  return {
    level,
    rows: DEFAULT_BOARD.rows,
    cols: DEFAULT_BOARD.cols,
    distinctTypes: DEFAULT_BOARD.distinctTypes,
    timeSeconds: DEFAULT_BOARD.timeSeconds,
    isMilestone: isMilestoneLevel(level),
    shiftMode: SHIFT_MODES[shiftModeId],
  };
}
