# Luật chơi & Thuật toán tìm đường

## 1. Luật chơi Nối Hình Onet

Hai ô `A` và `B` trên bảng được coi là ghép cặp hợp lệ khi thỏa mãn đồng thời:
1. `A` và `B` là 2 ô khác nhau (`A.r !== B.r || A.c !== B.c`).
2. Có cùng `typeId` (cùng loại hình thú hoặc cùng loại hoa quả).
3. Tồn tại đường gấp khúc nối tâm `A` và tâm `B` chỉ đi ngang/dọc qua các ô trống (`null`) hoặc vùng viền ngoài bảng, với **tối đa 2 lần rẽ góc vuông** (tương ứng tối đa 3 đoạn thẳng).

## 2. Thuật toán BFS giới hạn số lần rẽ (`src/utils/pathfinding.js`)

### Lưới mở rộng (Padded Grid)
Để xử lý tự nhiên trường hợp 2 ô nằm ở mép bảng nối vòng ra ngoài, bảng `rows × cols` được ánh xạ vào lưới `(rows + 2) × (cols + 2)`:
- Hàng `0`, hàng `rows + 1`, cột `0`, cột `cols + 1` luôn trống (`isPassable` trả về `true`).
- Mọi ô `board[r][c]` có tọa độ padded là `(r + 1, c + 1)`.

### Trạng thái tìm kiếm
Mỗi bước trong hàng đợi BFS lưu:
- `(pr, pc)`: vị trí hiện tại trên lưới mở rộng.
- `dir`: hướng di chuyển vừa đi (`0: Lên`, `1: Xuống`, `2: Trái`, `3: Phải`).
- `turns`: số lần rẽ đã dùng (`0`, `1`, hoặc `2`).
- `path`: danh sách điểm đã đi qua.

Mảng `minTurns[pr][pc][dir]` lưu số lần rẽ ít nhất từng đạt tới ô `(pr, pc)` theo hướng `dir`. Một nhánh mới chỉ được đẩy vào queue nếu `nextTurns <= 2` và `nextTurns < minTurns[nr][nc][nextDir]`.

### Rút gọn đường vẽ (`simplifyPath`)
Sau khi tìm thấy đường đi tới đích, các điểm thẳng hàng liên tiếp được loại bỏ, chỉ giữ lại điểm đầu, các điểm rẽ góc và điểm cuối để SVG `<polyline>` vẽ gọn và mượt.

## 3. Phát hiện bế tắc (Deadlock) & Đảo bảng

- `findAnyValidPair(board)` gom nhóm các ô còn lại theo `typeId` và kiểm tra từng cặp bằng `findConnectingPath`.
- Nếu không còn cặp nào hợp lệ, `shuffleRemainingTiles(board)` thu thập toàn bộ các ô khác `null`, xáo trộn bằng Fisher-Yates và đặt lại vào đúng các vị trí đang có ô (giữ nguyên các ô đã trống `null`), thử tối đa 25 lần để đảm bảo sau khi đảo có ít nhất 1 nước đi hợp lệ.
