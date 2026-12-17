# Kiến trúc hệ thống (Architecture)

## 1. Sơ đồ Component

```text
App
├── HeaderBar        # Chọn bộ hình (THEMES), độ khó (DIFFICULTIES), bật/tắt âm thanh
├── StatsBar         # Hiển thị điểm, combo, cặp còn lại, thanh thời gian & các nút điều khiển
├── ToastBanner      # Thông báo ngắn (tự động đảo bảng, v.v.)
├── GameBoard        # Lưới (rows + 2) x (cols + 2) + lớp phủ SVG vẽ đường nối
│   └── Tile         # Ô hình đơn lẻ với trạng thái selected / hinted / mismatch / matching
└── GameModal        # Hộp thoại Tạm dừng / Chiến thắng / Hết giờ
```

## 2. Luồng trạng thái (State Flow) trong `src/App.jsx`

1. **Khởi tạo:** `createBoard(rows, cols, theme.tiles, distinctTypes)` tạo mảng 2 chiều `board[r][c]` và đảm bảo có ít nhất 1 cặp nối được.
2. **Chọn ô thứ nhất:** Lưu vị trí `{ r, c }` vào `selected`. Nếu nhấn lại đúng ô đó sẽ bỏ chọn.
3. **Chọn ô thứ hai:**
   - Gọi `findConnectingPath(board, posA, posB)`.
   - **Nếu có đường nối (`path !== null`):**
     - Tính điểm cộng theo `combo` (duy trì trong cửa sổ `3500ms`).
     - Bật `matchingPair` và `activePath` để chạy animation biến mất + vẽ đường SVG trong `280ms`.
     - Sau `280ms`: gán `null` cho 2 ô trên `board`.
     - Nếu số ô còn lại `=== 0` → chuyển `status = 'won'` và cộng thưởng thời gian (`timeLeft * 10`).
     - Nếu còn ô nhưng `findAnyValidPair(nextBoard) === null` → tự động gọi `shuffleRemainingTiles(nextBoard)`.
   - **Nếu không nối được (`path === null`):**
     - Reset `combo = 0`, gán `mismatchPair` trong `360ms` để chạy hiệu ứng rung đỏ.

## 3. Ánh xạ tọa độ SVG trên `GameBoard`

`GameBoard.jsx` dùng CSS Grid với viền ngoài có độ rộng bằng nửa ô thường (`0.5fr`):

- Cột: `0.5fr repeat(cols, minmax(0, 1fr)) 0.5fr` → tổng chiều rộng = `cols + 1` đơn vị.
- Hàng: `0.5fr repeat(rows, minmax(0, 1fr)) 0.5fr` → tổng chiều cao = `rows + 1` đơn vị.

Với `viewBox="0 0 (cols + 1) * 100 (rows + 1) * 100"`, tọa độ tâm của một ô padded `(pr, pc)` là:

- `pc === 0` → `x = 25` (tâm viền trái)
- `1 <= pc <= cols` → `x = pc * 100` (tâm ô thứ `pc - 1`)
- `pc === cols + 1` → `x = (cols + 1) * 100 - 25` (tâm viền phải)

Quy tắc tương tự áp dụng cho `pr` và trục `y`. Nhờ vậy đường nối SVG luôn đi chính xác qua tâm các ô và co giãn responsive theo mọi kích thước màn hình.
