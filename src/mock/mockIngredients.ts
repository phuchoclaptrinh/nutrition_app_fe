
export const MOCK_DISH_DETAILS = [
  {
    id: "1",
    ingredients: [
      { name: "gà", quantity: "200 gram" },
      { name: "hành", quantity: "5 gram" },
      { name: "dầu ăn", quantity: "2 gram" },
      { name: "trứng", quantity: "2 quả" },
    ],
    methods: ["Luộc", "Xào"],
  },
  {
    id: "2",
    ingredients: [
      { name: "khoai tây", quantity: "150 gram" },
      { name: "muối", quantity: "3 gram" },
      { name: "dầu chiên", quantity: "10 gram" },
    ],
    methods: ["Chiên", "Nướng"],
  },
  {
    id: "3",
    ingredients: [
      { name: "rau cải", quantity: "200 gram" },
      { name: "muối", quantity: "2 gram" },
    ],
    methods: ["Luộc"],
  },
];

// 🧩 Một hàm duy nhất để lấy thông tin nguyên liệu + chế biến
export function getDishIngredients(dishId: string) {
  return (
    MOCK_DISH_DETAILS.find((d) => d.id === dishId) || {
      ingredients: [],
      methods: [],
    }
  );
}
