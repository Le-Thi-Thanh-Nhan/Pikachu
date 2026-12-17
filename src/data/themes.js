/**
 * Định nghĩa các bộ hình (themes) và mức độ khó (difficulties) cho trò chơi nối hình.
 */

export const ANIMAL_TILES = [
  { typeId: 'animal-cat', icon: '🐱', label: 'Mèo', bg: '#FFF1E6', accent: '#F4A261' },
  { typeId: 'animal-dog', icon: '🐶', label: 'Chó', bg: '#FEF3C7', accent: '#D97706' },
  { typeId: 'animal-rabbit', icon: '🐰', label: 'Thỏ', bg: '#FCE7F3', accent: '#EC4899' },
  { typeId: 'animal-fox', icon: '🦊', label: 'Cáo', bg: '#FFEDD5', accent: '#EA580C' },
  { typeId: 'animal-bear', icon: '🐻', label: 'Gấu', bg: '#F3E8D2', accent: '#92400E' },
  { typeId: 'animal-panda', icon: '🐼', label: 'Gấu trúc', bg: '#F1F5F9', accent: '#475569' },
  { typeId: 'animal-koala', icon: '🐨', label: 'Koala', bg: '#E2E8F0', accent: '#64748B' },
  { typeId: 'animal-lion', icon: '🦁', label: 'Sư tử', bg: '#FEF9C3', accent: '#CA8A04' },
  { typeId: 'animal-tiger', icon: '🐯', label: 'Hổ', bg: '#FFEDD5', accent: '#C2410C' },
  { typeId: 'animal-frog', icon: '🐸', label: 'Ếch', bg: '#DCFCE7', accent: '#16A34A' },
  { typeId: 'animal-monkey', icon: '🐵', label: 'Khỉ', bg: '#FDE68A', accent: '#B45309' },
  { typeId: 'animal-pig', icon: '🐷', label: 'Heo', bg: '#FFE4E6', accent: '#E11D48' },
  { typeId: 'animal-cow', icon: '🐮', label: 'Bò', bg: '#F8FAFC', accent: '#334155' },
  { typeId: 'animal-chick', icon: '🐥', label: 'Gà con', bg: '#FEF08A', accent: '#EAB308' },
  { typeId: 'animal-penguin', icon: '🐧', label: 'Chim cánh cụt', bg: '#E0F2FE', accent: '#0284C7' },
  { typeId: 'animal-owl', icon: '🦉', label: 'Cú mèo', bg: '#EDE9FE', accent: '#7C3AED' },
  { typeId: 'animal-octopus', icon: '🐙', label: 'Bạch tuộc', bg: '#FAE8FF', accent: '#C026D3' },
  { typeId: 'animal-whale', icon: '🐳', label: 'Cá voi', bg: '#DBEAFE', accent: '#2563EB' },
];

export const FRUIT_TILES = [
  { typeId: 'fruit-apple', icon: '🍎', label: 'Táo đỏ', bg: '#FEE2E2', accent: '#DC2626' },
  { typeId: 'fruit-green-apple', icon: '🍏', label: 'Táo xanh', bg: '#DCFCE7', accent: '#16A34A' },
  { typeId: 'fruit-banana', icon: '🍌', label: 'Chuối', bg: '#FEF9C3', accent: '#CA8A04' },
  { typeId: 'fruit-watermelon', icon: '🍉', label: 'Dưa hấu', bg: '#FFE4E6', accent: '#E11D48' },
  { typeId: 'fruit-grape', icon: '🍇', label: 'Nho', bg: '#F3E8FF', accent: '#9333EA' },
  { typeId: 'fruit-strawberry', icon: '🍓', label: 'Dâu tây', bg: '#FFE4E6', accent: '#BE123C' },
  { typeId: 'fruit-orange', icon: '🍊', label: 'Cam', bg: '#FFEDD5', accent: '#EA580C' },
  { typeId: 'fruit-lemon', icon: '🍋', label: 'Chanh', bg: '#FEF08A', accent: '#EAB308' },
  { typeId: 'fruit-peach', icon: '🍑', label: 'Đào', bg: '#FFEDD5', accent: '#F97316' },
  { typeId: 'fruit-cherry', icon: '🍒', label: 'Cherry', bg: '#FCE7F3', accent: '#DB2777' },
  { typeId: 'fruit-pineapple', icon: '🍍', label: 'Dứa', bg: '#FEF3C7', accent: '#D97706' },
  { typeId: 'fruit-kiwi', icon: '🥝', label: 'Kiwi', bg: '#ECFCCB', accent: '#65A30D' },
  { typeId: 'fruit-mango', icon: '🥭', label: 'Xoài', bg: '#FEF3C7', accent: '#F59E0B' },
  { typeId: 'fruit-coconut', icon: '🥥', label: 'Dừa', bg: '#F1F5F9', accent: '#475569' },
  { typeId: 'fruit-avocado', icon: '🥑', label: 'Bơ', bg: '#DCFCE7', accent: '#15803D' },
  { typeId: 'fruit-blueberry', icon: '🫐', label: 'Việt quất', bg: '#DBEAFE', accent: '#2563EB' },
  { typeId: 'fruit-melon', icon: '🍈', label: 'Dưa lưới', bg: '#ECFCCB', accent: '#4D7C0F' },
  { typeId: 'fruit-pear', icon: '🍐', label: 'Lê', bg: '#F7FEE7', accent: '#65A30D' },
];

export const FLOWER_TILES = [
  { typeId: 'flower-sakura', icon: '🌸', label: 'Hoa anh đào', bg: '#FCE7F3', accent: '#EC4899' },
  { typeId: 'flower-hibiscus', icon: '🌺', label: 'Hoa dâm bụt', bg: '#FFE4E6', accent: '#E11D48' },
  { typeId: 'flower-sunflower', icon: '🌻', label: 'Hướng dương', bg: '#FEF9C3', accent: '#CA8A04' },
  { typeId: 'flower-rose', icon: '🌹', label: 'Hoa hồng', bg: '#FEE2E2', accent: '#DC2626' },
  { typeId: 'flower-tulip', icon: '🌷', label: 'Hoa tulip', bg: '#FCE7F3', accent: '#DB2777' },
  { typeId: 'flower-daisy', icon: '🌼', label: 'Hoa cúc', bg: '#FEF08A', accent: '#EAB308' },
  { typeId: 'flower-lotus', icon: '🪷', label: 'Hoa sen', bg: '#FAE8FF', accent: '#C026D3' },
  { typeId: 'flower-bouquet', icon: '💐', label: 'Bó hoa', bg: '#EDE9FE', accent: '#7C3AED' },
  { typeId: 'flower-hyacinth', icon: '🪻', label: 'Lan dạ hương', bg: '#F3E8FF', accent: '#9333EA' },
  { typeId: 'flower-wilted', icon: '🥀', label: 'Hồng nhung', bg: '#FFE4E6', accent: '#9F1239' },
  { typeId: 'flower-clover', icon: '🍀', label: 'Cỏ bốn lá', bg: '#DCFCE7', accent: '#16A34A' },
  { typeId: 'flower-maple', icon: '🍁', label: 'Lá phong', bg: '#FFEDD5', accent: '#EA580C' },
  { typeId: 'flower-cactus', icon: '🌵', label: 'Xương rồng', bg: '#ECFCCB', accent: '#4D7C0F' },
  { typeId: 'flower-herb', icon: '🌿', label: 'Lá xanh', bg: '#DCFCE7', accent: '#15803D' },
  { typeId: 'flower-rice', icon: '🌾', label: 'Bông lúa', bg: '#FEF3C7', accent: '#D97706' },
  { typeId: 'flower-potted', icon: '🪴', label: 'Chậu cây', bg: '#ECFCCB', accent: '#65A30D' },
  { typeId: 'flower-palm', icon: '🌴', label: 'Cây dừa', bg: '#D1FAE5', accent: '#059669' },
  { typeId: 'flower-pine', icon: '🌲', label: 'Cây thông', bg: '#DCFCE7', accent: '#166534' },
];

export const THEMES = {
  animals: {
    id: 'animals',
    name: 'Hình Thú',
    badge: '🐾',
    description: 'Các loài thú dễ thương',
    tiles: ANIMAL_TILES,
  },
  fruits: {
    id: 'fruits',
    name: 'Hình Hoa Quả',
    badge: '🍓',
    description: 'Trái cây tươi mát nhiều màu sắc',
    tiles: FRUIT_TILES,
  },
  flowers: {
    id: 'flowers',
    name: 'Hình Hoa',
    badge: '🌸',
    description: 'Các loài hoa và cây lá rực rỡ',
    tiles: FLOWER_TILES,
  },
  mixed: {
    id: 'mixed',
    name: 'Hỗn Hợp',
    badge: '✨',
    description: 'Kết hợp hình thú, hoa quả và hoa',
    tiles: [
      ...ANIMAL_TILES.slice(0, 6),
      ...FRUIT_TILES.slice(0, 6),
      ...FLOWER_TILES.slice(0, 6),
    ],
  },
};

export const DIFFICULTIES = {
  easy: {
    id: 'easy',
    name: 'Dễ',
    rows: 6,
    cols: 8,
    distinctTypes: 12,
    timeSeconds: 120,
  },
  medium: {
    id: 'medium',
    name: 'Trung bình',
    rows: 8,
    cols: 12,
    distinctTypes: 16,
    timeSeconds: 210,
  },
  hard: {
    id: 'hard',
    name: 'Khó',
    rows: 10,
    cols: 14,
    distinctTypes: 18,
    timeSeconds: 300,
  },
};
