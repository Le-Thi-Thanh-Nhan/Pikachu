# Luật chơi, Thuật toán tìm đường & Cơ chế sụt bảng

## 1. Luật chơi Nối Hình Onet

Hai ô `A` và `B` trên bảng được ghép cặp hợp lệ khi:
1. `A` và `B` là 2 ô khác nhau (`A.r !== B.r || A.c !== B.c`).
2. Có cùng `typeId`.
3. Tồn tại đường gấp khúc nối tâm `A` và tâm `B` đi qua các ô trống (`null`) hoặc vùng viền ngoài bảng với **tối đa 2 lần rẽ góc vuông** (3 đoạn thẳng).

## 2. Thuật toán BFS giới hạn số lần rẽ (`src/utils/pathfinding.js`)

- Ánh xạ bảng `rows × cols` vào lưới mở rộng `(rows + 2) × (cols + 2)` có vành ngoài luôn trống.
- Duyệt BFS theo trạng thái `(pr, pc, dir, turns)` với `turns <= 2`, lưu số lần rẽ nhỏ nhất trong `minTurns[pr][pc][dir]`.
- Rút gọn đường đi qua `simplifyPath` để chỉ giữ điểm đầu, các góc rẽ và điểm cuối cho `<polyline>` SVG.

## 3. Hệ thống Level & 7 kiểu sụt bảng (`src/data/levels.js`, `src/utils/boardShift.js`)

- **Tăng ô mỗi 5 level (thời gian 10 phút / ván = 600s):**
  - Level 1–5: `8×16` (128 ô = 64 cặp)
  - Level 6–10: `10×16` (160 ô = 80 cặp)
  - Level 11–15: `10×18` (180 ô = 90 cặp)
  - Level 16+: `12×18` (216 ô = 108 cặp)
- **Các kiểu dịch chuyển sau khi xóa cặp ô:**
  - `none`: Cố định.
  - `down`: Các ô phía trên rơi xuống đáy cột.
  - `up`: Các ô phía dưới trồi lên đỉnh cột.
  - `left`: Các ô bên phải dồn sang mép trái hàng.
  - `right`: Các ô bên trái dồn sang mép phải hàng.
  - `center-in`: Nửa trái dồn sang phải về giữa, nửa phải dồn sang trái về giữa.
  - `center-out`: Nửa trái dồn ra mép trái, nửa phải dồn ra mép phải.
