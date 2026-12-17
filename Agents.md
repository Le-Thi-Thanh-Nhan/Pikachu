# Agents.md — Hướng dẫn dự án cho AI Agents & Developers

## 1. Tổng quan dự án
**Nối Hình Onet (Pikachu / Onet Connect)** là một trò chơi giải đố nối cặp hình trên nền web, xây dựng bằng **React 18** và **Vite 5** (JavaScript thuần, không dùng thư viện UI ngoài).

Người chơi chọn 2 ô có hình giống nhau. Nếu tồn tại đường nối gồm **tối đa 3 đoạn thẳng** (tương đương **tối đa 2 lần rẽ góc vuông 90°**) đi qua các ô trống hoặc vùng viền ngoài bảng, 2 ô đó sẽ phát hiệu ứng đường nối và biến mất. Trò chơi hỗ trợ nhiều bộ hình (**Hình Thú**, **Hình Hoa Quả**, **Hỗn Hợp**) và 3 mức độ khó.

---

## 2. Cấu trúc thư mục

```text
Pikachu/
├── Agents.md                       # Tài liệu mô tả dự án dành cho AI agents & developers
├── README.md                       # Giới thiệu, hướng dẫn cài đặt & cách chơi
├── index.html                      # Entry HTML của Vite
├── package.json                    # Khai báo dependencies & scripts
├── vite.config.js                  # Cấu hình Vite + @vitejs/plugin-react
├── docs/
│   ├── ARCHITECTURE.md             # Kiến trúc component, luồng state & bản đồ tọa độ SVG
│   ├── GAME_RULES_AND_ALGORITHM.md # Luật chơi & thuật toán tìm đường BFS <= 2 lần rẽ
│   └── THEMES_AND_CUSTOMIZATION.md # Hướng dẫn thêm bộ hình (themes) và độ khó mới
└── src/
    ├── main.jsx                    # Mount React root
    ├── App.jsx                     # State trung tâm, timer, combo, xử lý ghép cặp & deadlock
    ├── index.css                   # Toàn bộ CSS, layout responsive & animations
    ├── data/
    │   └── themes.js               # Định nghĩa ANIMAL_TILES, FRUIT_TILES, THEMES, DIFFICULTIES
    ├── utils/
    │   ├── pathfinding.js          # findConnectingPath() & findAnyValidPair()
    │   ├── boardGenerator.js       # createBoard(), shuffleRemainingTiles(), countRemainingTiles()
    │   └── sound.js                # Bộ tổng hợp âm thanh bằng Web Audio API
    └── components/
        ├── HeaderBar.jsx           # Chọn bộ hình, độ khó, bật/tắt âm thanh
        ├── StatsBar.jsx            # Điểm, combo, số cặp còn lại, đồng hồ, nút Gợi ý/Đảo/Tạm dừng/Chơi lại
        ├── GameBoard.jsx           # Lưới (rows+2) x (cols+2) và lớp phủ SVG vẽ đường nối
        ├── Tile.jsx                # Component từng ô hình (selected, hinted, mismatch, matching)
        └── GameModal.jsx           # Modal Tạm dừng / Chiến thắng / Hết giờ
```

---

## 3. Kiến trúc & Quy ước quan trọng

### 3.1. Bảng dữ liệu (`board`)
- `board` là mảng 2 chiều kích thước `rows × cols`.
- Mỗi phần tử là `null` (ô đã biến mất / trống) hoặc object tile:
  ```js
  { id: string, typeId: string, icon: string, label: string, bg: string, accent: string }
  ```
- **Bất biến (Invariant):** `rows * cols` bắt buộc phải là **số chẵn** để mọi ô đều ghép thành cặp.

### 3.2. Hệ tọa độ mở rộng (Padded Grid)
- Thuật toán tìm đường (`src/utils/pathfinding.js`) và lớp vẽ đường SVG (`src/components/GameBoard.jsx`) sử dụng lưới mở rộng kích thước `(rows + 2) × (cols + 2)` với chỉ số `pr ∈ [0, rows + 1]`, `pc ∈ [0, cols + 1]`.
- Ô trên `board[r][c]` tương ứng với tọa độ padded `(pr = r + 1, pc = c + 1)`.
- Vành ngoài cùng (`pr = 0`, `pr = rows + 1`, `pc = 0`, `pc = cols + 1`) luôn trống để đường nối có thể vòng ra ngoài mép bảng.
- **Lưu ý khi sửa UI lưới:** `GameBoard.jsx` sử dụng CSS Grid `0.5fr repeat(cols, 1fr) 0.5fr` cho cột và `0.5fr repeat(rows, 1fr) 0.5fr` cho hàng. Hàm `toSvgCoord(pr, pc, rows, cols)` ánh xạ chính xác tâm từng ô vào `viewBox="0 0 (cols+1)*100 (rows+1)*100"`. Nếu thay đổi tỉ lệ `0.5fr`, phải cập nhật đồng bộ `toSvgCoord`.

### 3.3. Xử lý bế tắc (Deadlock) & Bất đồng bộ
- Sau mỗi lần xóa 1 cặp ô, `App.jsx` kiểm tra `findAnyValidPair(nextBoard)`. Nếu trả về `null` và bảng vẫn còn ô, hệ thống tự động gọi `shuffleRemainingTiles(nextBoard)` và hiển thị thông báo toast.
- Khi đang chạy animation xóa cặp (`matchingPair !== null`, thời gian `280ms`), mọi thao tác click ô mới đều bị khóa để tránh sai lệch state.

---

## 4. Lệnh phát triển

> Yêu cầu môi trường: Node.js (>= 18) và npm.

```bash
# Cài đặt dependencies
npm install

# Chạy môi trường dev (hot reload)
npm run dev

# Build production
npm run build

# Xem trước bản build production
npm run preview
```

---

## 5. Hướng dẫn mở rộng cho Agents
- **Thêm bộ hình mới** (ví dụ: Đồ ăn, Phương tiện, Hình khối): chỉ cần thêm danh sách tile và đăng ký vào `THEMES` trong `src/data/themes.js`. UI `HeaderBar.jsx` tự động render theo `Object.values(THEMES)`.
- **Thay thế emoji bằng ảnh/SVG tùy chỉnh**: cập nhật `Tile.jsx` để render `<img>` hoặc component SVG thay cho `{tile.icon}` dựa theo `tile.typeId` hoặc thuộc tính `image` mới.
- **Thêm unit test**: nên ưu tiên test thuần cho `src/utils/pathfinding.js` (0 rẽ, 1 rẽ, 2 rẽ, đi vòng viền ngoài, 3 rẽ phải trả về `null`) và `src/utils/boardGenerator.js` (đủ cặp chẵn, không deadlock khi khởi tạo).
