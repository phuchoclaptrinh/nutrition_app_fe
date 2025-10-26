import React, { useState } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, ImageSourcePropType } from "react-native";
import theme from "../../config/theme";
import { useCart } from "../../context/CartContext";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
const C = theme.colors;

// Định nghĩa dữ liệu sản phẩm
export interface ProductItem {
  id: string;
  title: string;
  desc?: string;
  weight?: string;
  kcal?: string;
  priceNew: string;
  priceOld?: string;
  image: string | ImageSourcePropType;
}


export default function ProductCard({ item }: { item: ProductItem }) {
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const { addItem, subItem, items } = useCart();
  const found = items.find((i) => i.id === item.id);

  return (
    
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => navigation.navigate("FoodDetail", { item })}
       style={styles.card}>
      <Image source={{ uri: item.image as string }} style={styles.image} />

      <Text style={styles.title} numberOfLines={1}>
        {item.title}
      </Text>
      {item.desc && (
        <Text style={styles.desc} numberOfLines={2}>
          {item.desc}
        </Text>
      )}

      {/* chips */}
      <View style={styles.tags}>
        {item.weight && (
          <View style={[styles.chip, { borderColor: "#FF4D4F" }]}>
            <Text style={[styles.chipText, { color: "#FF4D4F" }]}>{item.weight}</Text>
          </View>
        )}
        {item.kcal && (
          <View style={[styles.chip, { borderColor: "#4CAF50" }]}>
            <Text style={[styles.chipText, { color: "#4CAF50" }]}>{item.kcal}</Text>
          </View>
        )}
      </View>

      {/* prices */}
      <View style={styles.priceRow}>
        <Text style={styles.priceNew}>{item.priceNew}</Text>
        {!!item.priceOld && <Text style={styles.priceOld}>{item.priceOld}</Text>}
      </View>

      {/* + button */}
      {found ? (
              <View style={styles.counterRow}>
                <TouchableOpacity style={styles.circleBtn} onPress={() => subItem(item.id)}>
                  <Text style={styles.fabTextsub}>－</Text>
                </TouchableOpacity>
                <Text style={styles.qtyText}>{found.quantity}</Text>
                <TouchableOpacity style={styles.circleBtnadd} onPress={() => addItem(item)}>
                  <Text style={styles.fabText}>＋</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity style={styles.fab} onPress={() => addItem(item)}>
                <Text style={styles.fabText}>＋</Text>
              </TouchableOpacity>
            )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 180, // card width theo figma (~2.5 card/row)
    backgroundColor: C.white,
    borderRadius: 12,
    padding: 8,
    marginRight: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  image: { width: "100%", height: 160, borderRadius: 8, marginBottom: 8 },
  title: { fontSize: 14, fontWeight: "700", color: C.text },
  desc: { fontSize: 12, color: "#6B7280", marginTop: 10 },
  tags: { flexDirection: "row", marginTop: 8, gap: 8 },
  chip: { paddingVertical: 2, paddingHorizontal: 8, borderWidth: 1, borderRadius: 6 },
  chipText: { fontSize: 11, fontWeight: "600" },
  priceRow: { flexDirection: "row", alignItems: "center", gap: 28, marginTop: 8, marginBottom: 30 },
  priceNew: { fontSize: 14, fontWeight: "700", color: C.primary },
  priceOld: { fontSize: 12, color: "#9CA3AF", textDecorationLine: "line-through" },
  fab: {
    position: "absolute",
    right: 12,
    bottom: 12,
    width: 24,
    height: 24,
    borderRadius: 14,
    backgroundColor: C.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  counterRow: {
    position: "absolute",
    right: 11,
    bottom: 11,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E8F4FF",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 0,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: {width: 0, height: 2},
  },
  circleBtnadd: {
    width: 24,
    height: 24,
    borderRadius: 14,
    backgroundColor: C.primary,
    alignItems: "center",
    justifyContent: "center",
    left: 16
  },
  circleBtn: {
    width: 24,
    height: 24,
    borderRadius: 14,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    right: 16,
    borderWidth: 2,
    borderColor: C.primary,
  },
  qtyText: { fontSize: 14, fontWeight: "700", marginHorizontal: 34, color: C.text },
  fabText: { color: "#fff", fontSize: 18, fontWeight: "700", lineHeight: 20 },
  fabTextsub: { color: "#000", fontSize: 18, fontWeight: "700", lineHeight: 20 },
});
