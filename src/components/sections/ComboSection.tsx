import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ListRenderItem,
} from "react-native";
import theme from "../../config/theme";
import ProductCard, { ProductItem } from "../Card/ComboCard";
import { MOCK_DISHES_PRODUCTS } from "../../mock/mockDishesProduct";

const C = theme.colors;

interface RecommendedSectionProps {
  data?: ProductItem[];
  onViewAll?: () => void;
  onAdd?: (item: ProductItem) => void;
  onSub?: (item: ProductItem) => void;
}

const DEFAULT_DATA: ProductItem[] = MOCK_DISHES_PRODUCTS.map((dish) => ({
  id: dish.id,
  title: dish.name,
  desc: dish.desc,
  weight: `${dish.weight} gram`,
  kcal: `${dish.kcal} kcal`,
  priceNew: `${dish.price_new.toLocaleString()}`,
  priceOld: dish.price_old ? `${dish.price_old.toLocaleString()}` : undefined,
  image: dish.image,
}));

export default function RecommendedSection({
  data = DEFAULT_DATA,
  onViewAll,
  onAdd,
  onSub,
}: RecommendedSectionProps) {
  const renderItem: ListRenderItem<ProductItem> = ({ item }) => (
    <ProductCard item={item} />
  );

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <Text style={styles.heading}>Có thể bạn sẽ chọn</Text>
        <TouchableOpacity onPress={onViewAll}>
          <Text style={styles.viewAll}>Xem tất cả</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={data}
        keyExtractor={(it) => it.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: "#FFF2DE",
    paddingTop: 16,
    paddingBottom: 16,
    paddingLeft: 16,
    gap: 16,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginRight: 16,
    marginBottom: 12,
  },
  heading: { fontSize: 16, fontWeight: "700", color: C.text },
  viewAll: { fontSize: 14, color: C.primary, fontWeight: "600" },
});
