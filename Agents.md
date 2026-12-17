# Agents.md — Hướng dẫn dự án cho AI Agents & Developers

## 1. Tổng quan dự án
**Nối Hình Onet (Pikachu / Onet Connect)** là một trò chơi giải đố nối cặp hình trên nền web, xây dựng bằng **React 18** và **Vite 5** (JavaScript thuần, không dùng thư viện UI ngoài).

Người chơi chọn 2 ô có hình giống nhau. Nếu tồn tại đường nối gồm **tối đa 3 đoạn thẳng** (tương đương **tối đa 2 lần rẽ góc vuông 90°**) đi qua các ô trống hoặc vùng viền ngoài bảng, 2 ô đó sẽ phát hiệu ứng đường nối và biến mất. Trò chơi hỗ trợ nhiều bộ hình (**Hình Thú**, **Hình Hoa Quả**, **Hình Hoa**, **Hỗn Hợp**), **Menu chính với Đường Level** (lưu tiến độ trong `localStorage` để chơi lại level cũ bất kỳ), bảng mặc định `16×8` (`8×16`, 10 phút/ván), các cơ chế **sụt/dồn ô**, **mạng hồi sinh**, và các **đạo cụ hỗ trợ**.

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
│   ├── GAME_RULES_AND_ALGORITHM.md # Luật chơi, BFS <= 2 lần rẽ & 7 kiểu sụt bảng
│   └── THEMES_AND_CUSTOMIZATION.md # Hướng dẫn thêm bộ hình (themes) và độ khó mới
└── src/
    ├── main.jsx                    # Mount React root
    ├── App.jsx                     # State trung tâm, level, mạng, đạo cụ, timer, combo
    ├── index.css                   # Toàn bộ CSS, ô thú nhỏ gọn (padding 4px) & animations
    ├── data/
    │   ├── themes.js               # ANIMAL_TILES, FRUIT_TILES, FLOWER_TILES, THEMES
    │   └── levels.js               # getLevelConfig(), SHIFT_MODES, mặc định 8x16 (10 phút)
    ├── utils/
    │   ├── pathfinding.js          # findConnectingPath() & findAnyValidPair()
    │   ├── boardGenerator.js       # createBoard(), shuffleRemainingTiles(), countRemainingTiles()
    │   ├── boardShift.js           # applyBoardShift() xử lý 7 kiểu sụt/dồn ô
    │   └── sound.js                # Bộ tổng hợp âm thanh bằng Web Audio API
    └── components/
        ├── MainMenu.jsx            # Menu chính, chọn theme & Đường Level (chơi lại level cũ)
        ├── HeaderBar.jsx           # Nút về Menu, Level, kiểu sụt, chọn bộ hình, âm thanh
        ├── StatsBar.jsx            # Điểm, mạng (+đổi mạng), cặp còn lại, đồng hồ & đạo cụ
        ├── GameBoard.jsx           # Lưới (rows+2) x (cols+2) cố định theo --tile-size & SVG path
        ├── Tile.jsx                # Ô hình nhỏ gọn (padding 4px) với các trạng thái tương tác
        └── GameModal.jsx           # Modal Tạm dừng / Hồi sinh (+2 phút) / Qua màn / Hết mạng
```

---

## 3. Kiến trúc & Quy ước quan trọng

### 3.1. Bảng dữ liệu (`board`) & Level
- `board` là mảng 2 chiều kích thước `rows × cols`.
- Mỗi phần tử là `null` (ô đã biến mất / trống) hoặc object tile:
  ```js
  { id: string, typeId: string, icon: string, label: string, bg: string, accent: string }
  ```
- **Bất biến (Invariant):** `rows * cols` bắt buộc phải là **số chẵn** để mọi ô đều ghép thành cặp.
- `getLevelConfig(level)` trong `src/data/levels.js` mặc định bắt đầu ở `8×16` (128 ô = 64 cặp, 10 phút/ván = `600s`), tăng kích thước bảng sau mỗi **5 level** (`8×16` → `10×16` → `10×18` → `12×18`) và xoay vòng 7 kiểu sụt ô (`none`, `down`, `up`, `left`, `right`, `center-in`, `center-out`) từ Level 3 trở đi.

### 3.2. Hệ tọa độ mở rộng (Padded Grid) & Ô nhỏ gọn
- Thuật toán tìm đường (`src/utils/pathfinding.js`) và lớp vẽ đường SVG (`src/components/GameBoard.jsx`) sử dụng lưới mở rộng kích thước `(rows + 2) × (cols + 2)` với chỉ số `pr ∈ [0, rows + 1]`, `pc ∈ [0, cols + 1]`.
- `GameBoard.jsx` sử dụng CSS variable `--tile-size` (`clamp(28px, 4.2vw, 38px)`) với `padding: 4px` trên `.tile-btn` để ô thú nhỏ gọn vừa khít icon + `4px` viền xung quanh.
- Kích thước cột/hàng giữ đúng tỉ lệ `0.5 : 1 : ... : 0.5` (`calc(var(--tile-size) * 0.5)` cho viền ngoài và `var(--tile-size)` cho ô nội dung), khớp chính xác với `toSvgCoord(pr, pc, rows, cols)` trong `viewBox="0 0 (cols+1)*100 (rows+1)*100"`.

### 3.3. Mạng, Hồi sinh & Đạo cụ
- Mặc định bắt đầu với `INITIAL_LIVES = 3` (tối đa `MAX_LIVES = 5`).
- Khi hết giờ (`timeLeft === 0`) và `lives > 0`, `status` chuyển sang `'revive'`; người chơi dùng 1 mạng để hồi sinh và nhận thêm `REVIVE_BONUS_SECONDS = 120` (2 phút).
- Giá đổi thêm 1 mạng bằng điểm tăng lũy tiến: `2500 + livesBought * 1500` để tránh lạm dụng.
- Đạo cụ gồm: **Gợi ý** (`hintsLeft`), **Tăng thời gian +30s** (`timeBoostsLeft`), **Hoán đổi 2 ô** (`swapsLeft` + `swapMode`), và **Đảo bảng** (`shufflesLeft`).

### 3.4. Xử lý bế tắc (Deadlock) & Bất đồng bộ
- Sau mỗi lần xóa 1 cặp ô và áp dụng `applyBoardShift(nextBoard, shiftMode)`, `App.jsx` kiểm tra `findAnyValidPair(shiftedBoard)`. Nếu trả về `null` và bảng vẫn còn ô, hệ thống tự động gọi `shuffleRemainingTiles` và hiển thị thông báo toast.
- Khi đang chạy animation xóa cặp (`matchingPair !== null`, thời gian `280ms`), mọi thao tác click ô mới đều bị khóa.

---

## 4. Lệnh phát triển

> Yêu cầu môi trường: Node.js (>= 18) và npm.

```bash
npm install
npm run dev
npm run build
npm run preview
```
