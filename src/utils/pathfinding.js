/**
 * Thuật toán tìm đường nối Onet / Pikachu (tối đa 3 đoạn thẳng = tối đa 2 lần rẽ góc).
 *
 * Bảng thực tế có kích thước rows x cols (chỉ số 0..rows-1, 0..cols-1).
 * Thuật toán sử dụng lưới mở rộng (padded grid) kích thước (rows + 2) x (cols + 2)
 * để các ô ở viền ngoài có thể nối vòng qua biên trống.
 */

const DIRECTIONS = [
  { dr: -1, dc: 0 }, // 0: Lên
  { dr: 1, dc: 0 },  // 1: Xuống
  { dr: 0, dc: -1 }, // 2: Trái
  { dr: 0, dc: 1 },  // 3: Phải
];

/**
 * Kiểm tra ô tại tọa độ padded (pr, pc) có trống để đi qua hay không.
 * Điểm đích (targetPr, targetPc) luôn được phép đi vào.
 */
function isPassable(board, pr, pc, targetPr, targetPc) {
  const rows = board.length;
  const cols = board[0].length;
  const paddedRows = rows + 2;
  const paddedCols = cols + 2;

  if (pr < 0 || pr >= paddedRows || pc < 0 || pc >= paddedCols) {
    return false;
  }
  if (pr === targetPr && pc === targetPc) {
    return true;
  }
  // Vùng viền mở rộng luôn trống
  if (pr === 0 || pr === paddedRows - 1 || pc === 0 || pc === paddedCols - 1) {
    return true;
  }
  return board[pr - 1][pc - 1] === null;
}

/**
 * Rút gọn danh sách điểm liên tiếp thành các điểm nút (điểm đầu, các góc rẽ, điểm cuối)
 * để vẽ đường SVG gọn gàng.
 */
function simplifyPath(points) {
  if (points.length <= 2) return points;
  const simplified = [points[0]];
  for (let i = 1; i < points.length - 1; i++) {
    const prev = simplified[simplified.length - 1];
    const curr = points[i];
    const next = points[i + 1];
    const sameRow = prev.pr === curr.pr && curr.pr === next.pr;
    const sameCol = prev.pc === curr.pc && curr.pc === next.pc;
    if (!sameRow && !sameCol) {
      simplified.push(curr);
    }
  }
  simplified.push(points[points.length - 1]);
  return simplified;
}

/**
 * Tìm đường nối hợp lệ (<= 2 lần rẽ) giữa 2 ô posA { r, c } và posB { r, c }.
 * Trả về mảng các điểm nút theo tọa độ padded [{ pr, pc }, ...] hoặc null nếu không nối được.
 */
export function findConnectingPath(board, posA, posB) {
  if (!posA || !posB) return null;
  if (posA.r === posB.r && posA.c === posB.c) return null;

  const tileA = board[posA.r]?.[posA.c];
  const tileB = board[posB.r]?.[posB.c];
  if (!tileA || !tileB || tileA.typeId !== tileB.typeId) {
    return null;
  }

  const rows = board.length;
  const cols = board[0].length;
  const paddedRows = rows + 2;
  const paddedCols = cols + 2;

  const startPr = posA.r + 1;
  const startPc = posA.c + 1;
  const targetPr = posB.r + 1;
  const targetPc = posB.c + 1;

  // minTurns[pr][pc][dir] lưu số lần rẽ nhỏ nhất đã đạt tới trạng thái này
  const minTurns = Array.from({ length: paddedRows }, () =>
    Array.from({ length: paddedCols }, () => [Infinity, Infinity, Infinity, Infinity])
  );

  // Queue BFS: mỗi phần tử lưu vị trí, hướng đi hiện tại, số lần rẽ và chuỗi điểm đi qua
  const queue = [];

  for (let dir = 0; dir < 4; dir++) {
    const nr = startPr + DIRECTIONS[dir].dr;
    const nc = startPc + DIRECTIONS[dir].dc;
    if (isPassable(board, nr, nc, targetPr, targetPc)) {
      minTurns[nr][nc][dir] = 0;
      const path = [
        { pr: startPr, pc: startPc },
        { pr: nr, pc: nc },
      ];
      if (nr === targetPr && nc === targetPc) {
        return simplifyPath(path);
      }
      queue.push({ pr: nr, pc: nc, dir, turns: 0, path });
    }
  }

  let head = 0;
  let bestPath = null;
  let bestTurns = Infinity;

  while (head < queue.length) {
    const current = queue[head++];
    if (current.turns > bestTurns) continue;

    for (let nextDir = 0; nextDir < 4; nextDir++) {
      // Không đi ngược lại hướng vừa tới
      if (
        (current.dir === 0 && nextDir === 1) ||
        (current.dir === 1 && nextDir === 0) ||
        (current.dir === 2 && nextDir === 3) ||
        (current.dir === 3 && nextDir === 2)
      ) {
        continue;
      }

      const nextTurns = current.dir === nextDir ? current.turns : current.turns + 1;
      if (nextTurns > 2) continue;

      const nr = current.pr + DIRECTIONS[nextDir].dr;
      const nc = current.pc + DIRECTIONS[nextDir].dc;

      if (!isPassable(board, nr, nc, targetPr, targetPc)) continue;

      if (nr === targetPr && nc === targetPc) {
        if (nextTurns < bestTurns) {
          bestTurns = nextTurns;
          bestPath = [...current.path, { pr: nr, pc: nc }];
        }
        continue;
      }

      if (nextTurns < minTurns[nr][nc][nextDir]) {
        minTurns[nr][nc][nextDir] = nextTurns;
        queue.push({
          pr: nr,
          pc: nc,
          dir: nextDir,
          turns: nextTurns,
          path: [...current.path, { pr: nr, pc: nc }],
        });
      }
    }
  }

  return bestPath ? simplifyPath(bestPath) : null;
}

/**
 * Tìm một cặp ô hợp lệ bất kỳ còn trên bảng.
 * Dùng cho nút Gợi ý (Hint) và kiểm tra bế tắc (Deadlock).
 */
export function findAnyValidPair(board) {
  const byType = new Map();

  for (let r = 0; r < board.length; r++) {
    for (let c = 0; c < board[r].length; c++) {
      const tile = board[r][c];
      if (!tile) continue;
      if (!byType.has(tile.typeId)) {
        byType.set(tile.typeId, []);
      }
      byType.get(tile.typeId).push({ r, c });
    }
  }

  for (const positions of byType.values()) {
    for (let i = 0; i < positions.length; i++) {
      for (let j = i + 1; j < positions.length; j++) {
        const path = findConnectingPath(board, positions[i], positions[j]);
        if (path) {
          return { a: positions[i], b: positions[j], path };
        }
      }
    }
  }

  return null;
}
