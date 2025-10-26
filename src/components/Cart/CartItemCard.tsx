import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ImageSourcePropType,
} from "react-native";
import theme from "../../config/theme";
import { useCart } from "../../context/CartContext";

const C = theme.colors;

export interface CartItem {
  id: string;
  title: string;
  desc?: string;
  weight?: string;
  kcal?: string;
  priceNew: string;
  image: string | ImageSourcePropType;
  quantity: number;
}

interface CartItemCardProps {
  item: CartItem;
}

export default function CartItemCard({ item }: CartItemCardProps) {
  const { addItem, subItem } = useCart();

  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image as string }} style={styles.image} />

      <View style={{ flex: 1 }}>
        {/* Tên và mô tả */}
        <Text style={styles.title}>{item.title}</Text>
        {item.desc && (
          <Text style={styles.desc} numberOfLines={1}>
            {item.desc}
          </Text>
        )}

        {/* Chips */}
        <View style={styles.tags}>
          {item.weight && (
            <View style={[styles.chip, { borderColor: "#FF4D4F" }]}>
              <Text style={[styles.chipText, { color: "#FF4D4F" }]}>
                {item.weight}
              </Text>
            </View>
          )}
          {item.kcal && (
            <View style={[styles.chip, { borderColor: "#4CAF50" }]}>
              <Text style={[styles.chipText, { color: "#4CAF50" }]}>
                {item.kcal}
              </Text>
            </View>
          )}
        </View>

        {/* Giá + nút cộng trừ */}
        <View style={styles.priceRow}>
          <Text style={styles.price}>{item.priceNew}đ</Text>
          <View style={styles.counterRow}>
            <TouchableOpacity
              style={styles.circleBtn}
              onPress={() => subItem(item.id)}
            >
              <Text style={styles.fabTextsub}>－</Text>
            </TouchableOpacity>
            <Text style={styles.qtyText}>{item.quantity}</Text>
            <TouchableOpacity
              style={styles.circleBtnadd}
              onPress={() => addItem(item)}
            >
              <Text style={styles.fabText}>＋</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    top: 50,
  },
  image: { width: 70, height: 70, borderRadius: 8, marginRight: 10 },
  title: { fontSize: 14, fontWeight: "700", color: C.text },
  desc: { fontSize: 12, color: "#6B7280", marginVertical: 4 },
  tags: { flexDirection: "row", gap: 8, marginVertical: 4 },
  chip: { paddingVertical: 2, paddingHorizontal: 8, borderWidth: 1, borderRadius: 6 },
  chipText: { fontSize: 11, fontWeight: "600" },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: { fontSize: 14, fontWeight: "700", color: C.primary },
  counterRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E8F4FF",
    borderRadius: 14,
    paddingHorizontal: 10,
  },
  circleBtnadd: {
    width: 22,
    height: 22,
    borderRadius: 14,
    backgroundColor: C.primary,
    alignItems: "center",
    justifyContent: "center",
    left: 10,
  },
  circleBtn: {
    width: 22,
    height: 22,
    borderRadius: 14,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: C.primary,
    right: 10,
  },
  qtyText: { fontSize: 14, fontWeight: "700", marginHorizontal: 8, color: C.text },
  fabText: { color: "#fff", fontSize: 16, fontWeight: "700", lineHeight: 18 },
  fabTextsub: { color: "#000", fontSize: 16, fontWeight: "700", lineHeight: 18 },
});
