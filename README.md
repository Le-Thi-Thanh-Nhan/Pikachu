# Nối Hình Onet — Thú & Hoa Quả

Ứng dụng web trò chơi nối hình (phong cách Pikachu / Onet Connect) viết bằng **React + Vite**. Người chơi tìm và nối 2 hình giống nhau bằng tối đa 3 đoạn thẳng để làm chúng biến mất trước khi hết thời gian.

## Tính năng chính

- **Nhiều bộ hình đa dạng:**
  - 🐾 **Hình Thú:** 18 loài thú dễ thương với màu nền pastel riêng biệt.
  - 🍓 **Hình Hoa Quả:** 18 loại trái cây tươi mát.
  - ✨ **Hỗn Hợp:** Kết hợp cả hình thú và hoa quả trong cùng màn chơi.
- **3 mức độ khó:** Dễ (`6×8`), Trung bình (`8×12`), Khó (`10×14`).
- **Thuật toán nối hình chuẩn Onet:** Hỗ trợ nối thẳng, 1 góc rẽ, 2 góc rẽ và đi vòng qua viền ngoài bảng, kèm đường vẽ SVG phát sáng.
- **Hỗ trợ chơi mượt mà:**
  - Tính điểm theo **Combo** khi nối liên tiếp nhanh.
  - **Gợi ý (Hint):** Tự động làm nổi bật 1 cặp hợp lệ.
  - **Đảo bảng (Shuffle):** Chủ động đảo vị trí hoặc **tự động đảo** khi bảng hết nước đi (deadlock).
  - **Âm thanh tổng hợp (Web Audio API):** Có nút bật/tắt, hoạt động hoàn toàn offline không cần tải file âm thanh.

## Cài đặt & Chạy dự án

Yêu cầu: **Node.js >= 18** và **npm**.

```bash
# 1. Cài đặt các gói phụ thuộc
npm install

# 2. Chạy server phát triển
npm run dev

# 3. Build bản production
npm run build
```

## Tài liệu chi tiết

- [Agents.md](./Agents.md) — Tài liệu tổng quan kỹ thuật dành cho AI Agents & Developers.
- [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) — Kiến trúc React components, quản lý state và hệ tọa độ SVG.
- [docs/GAME_RULES_AND_ALGORITHM.md](./docs/GAME_RULES_AND_ALGORITHM.md) — Luật chơi và chi tiết thuật toán tìm đường BFS ≤ 2 lần rẽ.
- [docs/THEMES_AND_CUSTOMIZATION.md](./docs/THEMES_AND_CUSTOMIZATION.md) — Cách thêm bộ hình mới, độ khó mới hoặc thay icon bằng ảnh/SVG.
