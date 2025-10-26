// src/mock/mockDishes.ts

export interface Dish {
  id: string;
  name: string;
  desc?: string;
  image: string;
  price_new: number;
  price_old?: number;
  weight: number;
  kcal: number;
  created_at: string;
  updated_at: string;
}

export const MOCK_DISHES_PRODUCTS: Dish[] = [
  {
    id: "1",
    name: "Combo 1",
    desc: "Cơm trắng kết hợp cá chiên xù vàng giòn, ăn kèm nước mắm tỏi ớt.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=400",
    price_new: 150000,
    price_old: 250000,
    weight: 350,
    kcal: 520,
    created_at: "2025-09-01T10:00:00Z",
    updated_at: "2025-09-01T10:00:00Z",
  },
  {
    id: "2",
    name: "Combo 2",
    desc: "Khoai tây chiên giòn rụm, thơm béo, chấm cùng tương ớt.",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=400",
    price_new: 45000,
    price_old: 60000,
    weight: 200,
    kcal: 350,
    created_at: "2025-09-01T10:00:00Z",
    updated_at: "2025-09-01T10:00:00Z",
  },
  {
    id: "3",
    name: "Combo 3",
    desc: "Thịt bò tươi mềm xào cùng ớt chuông đỏ xanh, đậm đà dinh dưỡng.",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400",
    price_new: 120000,
    price_old: 160000,
    weight: 300,
    kcal: 480,
    created_at: "2025-09-01T10:00:00Z",
    updated_at: "2025-09-01T10:00:00Z",
  },
  {
    id: "4",
    name: "Combo 4",
    desc: "Rau xà lách, cà chua, dưa leo tươi mát với nước sốt dầu giấm chua ngọt.",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400",
    price_new: 65000,
    weight: 250,
    kcal: 220,
    created_at: "2025-09-01T10:00:00Z",
    updated_at: "2025-09-01T10:00:00Z",
  },
  {
    id: "5",
    name: "Combo 5",
    desc: "Món tráng miệng thơm ngon, mềm mịn, tan chảy trong miệng.",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400",
    price_new: 30000,
    weight: 120,
    kcal: 180,
    created_at: "2025-09-01T10:00:00Z",
    updated_at: "2025-09-01T10:00:00Z",
  },
];
