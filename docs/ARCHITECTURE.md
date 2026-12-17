# Kiến trúc hệ thống (Architecture)

## 1. Sơ đồ Component

```text
App
├── HeaderBar        # Hiển thị Level, kiểu sụt, chọn bộ hình (THEMES) & bật/tắt âm thanh
├── StatsBar         # Điểm, combo, mạng (+đổi mạng), cặp còn lại, đồng hồ & các đạo cụ
├── ToastBanner      # Thông báo ngắn (hồi sinh, đổi mạng, tự động đảo bảng, ...)
├── GameBoard        # Lưới (rows + 2) x (cols + 2) theo --tile-size & lớp phủ SVG
│   └── Tile         # Ô hình nhỏ gọn (padding 4px)
└── GameModal        # Hộp thoại Tạm dừng / Hồi sinh (+2 phút) / Qua Level / Hết mạng
```

## 2. Luồng trạng thái (State Flow) trong `src/App.jsx`

1. **Khởi tạo màn:** `getLevelConfig(level)` lấy kích thước bảng, thời gian và kiểu sụt (`shiftMode`). `createBoard(...)` tạo bảng đảm bảo có ít nhất 1 cặp nối được.
2. **Chế độ thường vs Chế độ Hoán đổi (`swapMode`):**
   - Nếu `swapMode === true`: chọn 2 ô bất kỳ sẽ đổi chỗ trực tiếp 2 ô đó và trừ 1 lượt Hoán đổi.
   - Nếu `swapMode === false`: gọi `findConnectingPath(board, posA, posB)` để kiểm tra nối hợp lệ.
3. **Khi nối thành công:**
   - Phát animation & đường vẽ SVG trong `280ms`.
   - Xóa 2 ô, sau đó gọi `applyBoardShift(nextBoard, levelConfig.shiftMode.id)` để sụt/dồn các ô còn lại.
   - Kiểm tra hết bảng (`status = 'won'`) hoặc kiểm tra deadlock (`findAnyValidPair`) để tự động đảo bảng nếu cần.
4. **Khi hết giờ (`timeLeft === 0`):**
   - Nếu `lives > 0` → `status = 'revive'` (cho phép dùng 1 mạng để hồi sinh `+120s`).
   - Nếu `lives === 0` → `status = 'lost'`.

## 3. Ánh xạ tọa độ SVG & Ô nhỏ gọn trên `GameBoard`

- Mỗi ô sử dụng kích thước cố định tương đối `--tile-size` (`clamp(28px, 4.2vw, 38px)`) với `padding: 4px`.
- Lưới dùng `calc(var(--tile-size) * 0.5)` cho hàng/cột viền ngoài và `var(--tile-size)` cho các hàng/cột nội dung, giữ đúng tỉ lệ `0.5 : 1 : ... : 0.5` khớp với `toSvgCoord(pr, pc, rows, cols)` trong `viewBox="0 0 (cols + 1) * 100 (rows + 1) * 100"`.
