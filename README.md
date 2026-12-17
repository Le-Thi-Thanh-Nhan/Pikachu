# Nối Hình Onet — Thú & Hoa Quả

Ứng dụng web trò chơi nối hình (phong cách Pikachu / Onet Connect) viết bằng **React + Vite**.

## Tính năng chính

- **Nhiều bộ hình:** 🐾 **Hình Thú**, 🍓 **Hình Hoa Quả**, ✨ **Hỗn Hợp**.
- **Hệ thống Level tăng tiến:**
  - Cứ sau mỗi **5 level**, kích thước bảng và số lượng loại hình tăng dần (`4×6` → `6×8` → `8×10` → `8×12` → `10×14`).
  - Từ Level 3 trở đi, các ô còn lại sau khi nối thành công sẽ **dịch chuyển** theo cơ chế của màn: cố định, sụt xuống, sụt lên, sụt sang trái, sụt sang phải, dồn vào chính giữa, hoặc tách sang 2 bên từ chính giữa.
- **Chế độ Mạng & Hồi sinh:**
  - Khởi đầu với **3 mạng** (tối đa 5 mạng). Khi hết giờ, dùng 1 mạng để hồi sinh và nhận thêm **+2 phút**.
  - Có thể **đổi mạng bằng điểm** với giá tăng dần (`2.500 → 4.000 → 5.500...`) để giữ cân bằng.
- **Đạo cụ hỗ trợ:**
  - 💡 **Gợi ý:** Tìm 1 cặp nối được.
  - ⏱️ **+30s:** Cộng thêm 30 giây cho lượt chơi hiện tại.
  - 🔄 **Hoán đổi:** Chọn 2 ô thú bất kỳ để đổi chỗ trực tiếp cho nhau.
  - 🔀 **Đảo bảng:** Xáo trộn vị trí các ô còn lại (tự động đảo khi hết nước đi).
- **UI ô thú nhỏ gọn:** Kích thước ô vừa khít hình thú/hoa quả với khoảng đệm `4px` xung quanh.

## Cài đặt & Chạy dự án

Yêu cầu: **Node.js >= 18** và **npm**.

```bash
npm install
npm run dev
```

## Tài liệu chi tiết

- [Agents.md](./Agents.md) — Tài liệu kỹ thuật dành cho AI Agents & Developers.
- [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) — Kiến trúc React components, quản lý state và hệ tọa độ SVG.
- [docs/GAME_RULES_AND_ALGORITHM.md](./docs/GAME_RULES_AND_ALGORITHM.md) — Luật chơi, thuật toán tìm đường BFS và 7 kiểu sụt bảng.
- [docs/THEMES_AND_CUSTOMIZATION.md](./docs/THEMES_AND_CUSTOMIZATION.md) — Cách thêm bộ hình mới hoặc tùy biến giao diện.
