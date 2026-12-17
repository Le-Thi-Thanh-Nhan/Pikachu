# Bộ hình (Themes) & Tùy biến

## 1. Cấu trúc bộ hình trong `src/data/themes.js`

Mỗi ô hình mẫu trong `ANIMAL_TILES` hoặc `FRUIT_TILES` có cấu trúc:

```js
{
  typeId: 'animal-cat', // Định danh duy nhất dùng để so khớp cặp
  icon: '🐱',           // Ký tự hiển thị trên ô
  label: 'Mèo',         // Tên mô tả (dùng cho aria-label)
  bg: '#FFF1E6',        // Màu nền ô
  accent: '#F4A261',    // Màu viền và bóng đổ 3D
}
```

Các bộ hình được khai báo trong `THEMES`:
- `animals`: Hình Thú (18 loại)
- `fruits`: Hình Hoa Quả (18 loại)
- `flowers`: Hình Hoa (18 loại)
- `mixed`: Hỗn Hợp (6 thú + 6 hoa quả + 6 hoa)

## 2. Cách thêm một bộ hình mới

1. Tạo mảng tile mới trong `src/data/themes.js` (ví dụ `FOOD_TILES`, đảm bảo có ít nhất 18 phần tử nếu dùng cho mức độ Khó `10×14`).
2. Thêm entry mới vào object `THEMES`:
   ```js
   food: {
     id: 'food',
     name: 'Đồ Ăn',
     badge: '🍔',
     description: 'Các món ăn hấp dẫn',
     tiles: FOOD_TILES,
   }
   ```
3. Giao diện `HeaderBar.jsx` sẽ tự động hiển thị nút chọn bộ hình mới.

## 3. Cách thay Emoji bằng hình ảnh PNG/SVG tùy chỉnh

Nếu muốn dùng ảnh minh họa riêng thay cho emoji:
1. Thêm thuộc tính `imageSrc` vào từng tile trong `src/data/themes.js`.
2. Cập nhật `src/components/Tile.jsx` để render `<img src={tile.imageSrc} alt={tile.label} className="tile-img" />` khi có `tile.imageSrc`.

## 4. Tùy chỉnh độ khó (`DIFFICULTIES`)

Mỗi mức độ khó gồm:
- `rows`, `cols`: kích thước lưới (tích `rows * cols` bắt buộc phải là số chẵn).
- `distinctTypes`: số lượng loại hình khác nhau được lấy ra cho ván chơi (không vượt quá số tile trong theme).
- `timeSeconds`: thời gian đếm ngược tính bằng giây.
