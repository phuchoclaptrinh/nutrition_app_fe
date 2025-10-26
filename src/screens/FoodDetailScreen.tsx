import React from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { useRoute, RouteProp, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import theme from "../config/theme";
import { FoodItem } from "../components/Card/FoodCard";
import { getDishIngredients } from "../mock/mockIngredients";
import { useCart } from "../context/CartContext";
import CartBar from "../components/Cart/CartBar"; // ✅ import CartBar

const C = theme.colors;

export default function FoodDetailScreen() {
  const route = useRoute<RouteProp<{ params: { item: FoodItem } }, "params">>();
  const navigation = useNavigation();
  const { item } = route.params;

  const { addItem, subItem, items } = useCart();
  const found = items.find((i) => i.id === item.id);
  const qty = found?.quantity || 0;

  const { ingredients, methods } = getDishIngredients(item.id);
  const pricePerItem = parseInt(item.priceNew.replace(/\./g, ""), 10) || 0;
  const totalPrice = qty > 0 ? pricePerItem * qty : pricePerItem;

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Ảnh + Nút quay lại */}
        <View>
          <Image source={{ uri: item.image as string }} style={styles.image} />
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Chi tiết món ăn</Text>
        </View>

        {/* Tên món */}
        <Text style={styles.title}>{item.title}</Text>

        {/* Thành phần */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🧂 Thành phần</Text>
          {ingredients.map((ing, i) => (
            <Text key={i} style={styles.sectionText}>
              • <Text style={{ fontWeight: "700" }}>{ing.quantity}</Text> {ing.name}
            </Text>
          ))}
        </View>

        {/* Cách chế biến */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🍳 Cách thức chế biến</Text>
          {methods.map((m, i) => (
            <Text key={i} style={styles.sectionText}>
              • {m}
            </Text>
          ))}
        </View>
        {/* Footer (hiển thị giá và nút thêm/giảm) */}
      <View style={styles.footer}>
        <View>
        <View style={styles.tags}>
          <View style={[styles.chip, { borderColor: "#FF4D4F" }]}>
            <Text style={[styles.chipText, { color: "#FF4D4F" }]}>{item.weight}</Text>
          </View>
          <View style={[styles.chip, { borderColor: "#4CAF50" }]}>
            <Text style={[styles.chipText, { color: "#4CAF50" }]}>{item.kcal}</Text>
          </View>
        </View>
            <Text style={styles.price}>{totalPrice.toLocaleString("vi-VN")}đ</Text>
          </View>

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
          <TouchableOpacity style={styles.circleBtnadd} onPress={() => addItem(item)}>
             <Text style={styles.fabText}>＋</Text>
          </TouchableOpacity>
        )}
      </View>
      </ScrollView>

      

      {/* ✅ Giỏ hàng cố định dưới màn hình */}
      <CartBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  image: { width: "100%", height: 220 },
  backBtn: {
    position: "absolute",
    top: 50,
    left: 20,
    backgroundColor: "rgba(0,0,0,0.4)",
    borderRadius: 20,
    padding: 6,
  },
  headerTitle: {
    position: "absolute",
    top: 50,
    alignSelf: "center",
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  title: { fontSize: 20, fontWeight: "700", margin: 16, color: C.text },
  section: {
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 12,
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
  },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: C.primary, marginBottom: 8 },
  sectionText: { fontSize: 14, color: "#555", marginBottom: 4 },

  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 12,
    borderRadius: 12,
  },
  tags: { flexDirection: "row", marginTop: 8, gap: 8 },
  chip: { paddingVertical: 2, paddingHorizontal: 8, borderWidth: 1, borderRadius: 6 },
  chipText: { fontSize: 11, fontWeight: "600" },
  price: { fontSize: 18, fontWeight: "700", color: C.primary },
  
  counterRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E8F4FF",
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 2,
  },
  circleBtnadd: {
    width: 24,
    height: 24,
    borderRadius: 14,
    backgroundColor: C.primary,
    alignItems: "center",
    justifyContent: "center",
    left: 8,
  },
  circleBtn: {
    width: 24,
    height: 24,
    borderRadius: 14,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    right: 8,
    borderWidth: 2,
    borderColor: C.primary,
  },
  qtyText: { fontSize: 14, fontWeight: "700", marginHorizontal: 8, color: C.text },
  fabText: { color: "#fff", fontSize: 18, fontWeight: "700", lineHeight: 18 },
  fabTextsub: { color: "#000", fontSize: 18, fontWeight: "700", lineHeight: 18 },
  addBtn: {
    backgroundColor: C.primary,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
});
