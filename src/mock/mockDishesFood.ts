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

export const MOCK_DISHES: Dish[] = [
  {
    id: "1",
    name: "Cơm cá chiên xù",
    desc: "main",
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
    name: "Khoai tây chiên",
    desc: "side",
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
    name: "Bò xào ớt chuông",
    desc: "main",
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
    name: "Salad rau củ trộn dầu giấm",
    desc: "vegetable",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400",
    price_new: 65000,
    weight: 250,
    kcal: 220,
    created_at: "2025-09-01T10:00:00Z",
    updated_at: "2025-09-01T10:00:00Z",
  },
  {
    id: "5",
    name: "Bánh Flan trứng sữa",
    desc: "dessert",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400",
    price_new: 30000,
    weight: 120,
    kcal: 180,
    created_at: "2025-09-01T10:00:00Z",
    updated_at: "2025-09-01T10:00:00Z",
  },
];
