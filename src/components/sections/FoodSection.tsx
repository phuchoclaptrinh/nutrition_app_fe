import React, { useState } from "react";
import { View, Text, StyleSheet, FlatList, ListRenderItem } from "react-native";
import FoodCard from "../Card/FoodCard";
import CategoryTabs from "../common/CategoryTabs";
import theme from "../../config/theme";
import type { FoodItem } from "../Card/FoodCard"; // import interface từ FoodCard
import ProductCard from "../Card/ComboCard";
import { MOCK_DISHES } from "../../mock/mockDishesFood";
const C = theme.colors;
interface CustomFoodSectionProps {
  data?: FoodItem[];
  onAdd?: (item: FoodItem) => void;
  onSub?: (item: FoodItem) => void;
}
const DATA: FoodItem[] = MOCK_DISHES.map((dish) => ({
  id: dish.id,
  title: dish.name,
  desc: dish.desc,
  weight: `${dish.weight} gram`,
  kcal: `${dish.kcal} kcal`,
  priceNew: `${dish.price_new.toLocaleString()}`,
  priceOld: dish.price_old ? `${dish.price_old.toLocaleString()}` : undefined,
  image: dish.image,
}));


export default function CustomFoodSection({
  data = DATA,
  onAdd,
  onSub,
}: CustomFoodSectionProps) {
  const [activeTab, setActiveTab] = useState<string>("main");
  const filteredData = data.filter((item) => item.desc === activeTab);
  const renderItem: ListRenderItem<FoodItem> = ({ item }) => (
    <FoodCard item={item} />
  );

  return (
    <View style={styles.wrap}>
      <Text style={styles.heading}>Tự chọn món</Text>
      <CategoryTabs onChange={(tab) => setActiveTab(tab.key)}  />

      <View style={styles.grid}>
        <FlatList
          style={{marginRight: 14}}
          data={filteredData}
          keyExtractor={(it) => it.id}
          numColumns={2}
          renderItem={renderItem}
          scrollEnabled={false} // để scroll theo ScrollView cha
          ListEmptyComponent={<Text>Không có món nào</Text>}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: "#fff",
    padding: 16,
  },
  heading: {
    fontSize: 16,
    fontWeight: "700",
    color: C.text,
    marginBottom: 28,
    marginTop: 10,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
});
