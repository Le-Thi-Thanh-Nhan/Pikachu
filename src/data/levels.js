/**
 * Cấu hình hệ thống Level từ dễ đến khó.
 * - Cứ sau mỗi 5 level, kích thước bảng (số ô) và số loại hình sẽ tăng lên.
 * - Các level sau bổ sung thêm cơ chế dịch chuyển (sụt) ô sau mỗi lần nối thành công.
 */

export const SHIFT_MODES = {
  none: {
    id: 'none',
    name: 'Cố định',
    icon: '🧱',
    description: 'Các ô giữ nguyên vị trí sau khi nối',
  },
  down: {
    id: 'down',
    name: 'Sụt xuống',
    icon: '⬇️',
    description: 'Các ô phía trên rơi xuống lấp chỗ trống',
  },
  up: {
    id: 'up',
    name: 'Sụt lên',
    icon: '⬆️',
    description: 'Các ô phía dưới trồi lên lấp chỗ trống',
  },
  left: {
    id: 'left',
    name: 'Sụt sang trái',
    icon: '⬅️',
    description: 'Các ô bên phải dồn sang trái',
  },
  right: {
    id: 'right',
    name: 'Sụt sang phải',
    icon: '➡️',
    description: 'Các ô bên trái dồn sang phải',
  },
  'center-in': {
    id: 'center-in',
    name: 'Dồn vào giữa',
    icon: '➡️⬅️',
    description: 'Các ô ở 2 bên dồn vào chính giữa bảng',
  },
  'center-out': {
    id: 'center-out',
    name: 'Tách 2 bên',
    icon: '⬅️➡️',
    description: 'Các ô tách từ chính giữa sang 2 bên mép bảng',
  },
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

/**
 * Bậc kích thước bảng theo từng cụm 5 level:
 * - Level 1..5:   4x6  (24 ô = 12 cặp)
 * - Level 6..10:  6x8  (48 ô = 24 cặp)
 * - Level 11..15: 8x10 (80 ô = 40 cặp)
 * - Level 16..20: 8x12 (96 ô = 48 cặp)
 * - Level 21+:    10x14 (140 ô = 70 cặp)
 */
const BOARD_TIERS = [
  { rows: 4, cols: 6, distinctTypes: 8, timeSeconds: 90 },
  { rows: 6, cols: 8, distinctTypes: 12, timeSeconds: 135 },
  { rows: 8, cols: 10, distinctTypes: 14, timeSeconds: 185 },
  { rows: 8, cols: 12, distinctTypes: 16, timeSeconds: 225 },
  { rows: 10, cols: 14, distinctTypes: 18, timeSeconds: 280 },
];

/**
 * Trả về cấu hình đầy đủ cho một level (>= 1).
 */
export function getLevelConfig(levelNumber) {
  const level = Math.max(1, Math.floor(levelNumber));
  const tierIndex = Math.min(Math.floor((level - 1) / 5), BOARD_TIERS.length - 1);
  const tier = BOARD_TIERS[tierIndex];

  // Level 1 & 2 cố định để làm quen, từ Level 3 trở đi xoay vòng các kiểu sụt
  let shiftModeId = 'none';
  if (level >= 3) {
    const idx = (level - 2) % SHIFT_ROTATION.length;
    shiftModeId = SHIFT_ROTATION[idx];
  }

  return {
    level,
    tier: tierIndex + 1,
    rows: tier.rows,
    cols: tier.cols,
    distinctTypes: tier.distinctTypes,
    timeSeconds: tier.timeSeconds,
    shiftMode: SHIFT_MODES[shiftModeId],
  };
}
