import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ScrollView
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useCart } from "../context/CartContext";
import CartItemCard from "../components/Cart/CartItemCard";
import CartBar from "../components/Cart/CartBar";
import theme from "../config/theme";
import { ScreenHeader } from "../components/Header/ScreenHeader";
const C = theme.colors;

export default function CartScreen() {
  const navigation = useNavigation();
  const { items, total } = useCart();

  const totalKcal = items.reduce((sum, i) => {
    const kcal = parseInt(i.kcal?.replace(/\D/g, "") || "0", 10);
    return sum + kcal * (i.quantity || 1);
  }, 0);

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* Header */}
      <ScreenHeader title="Thanh toán"/>

      {/* Danh sách món ăn */}
      <FlatList
        data={items}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => <CartItemCard item={item} />}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 100, color: "#888" }}>
            Giỏ hàng trống
          </Text>
        }
        contentContainerStyle={{ padding: 16, paddingBottom: 140 }}
      />

      {/* Thông tin đơn hàng */}
      {items.length > 0 && (
        <View style={styles.summaryBox}>
          <Text style={styles.summaryTitle}>Thông tin đơn hàng</Text>

          <View style={styles.summaryRow}>
            <Text style={styles.dot}>•</Text>
            <Text style={styles.summaryLabel}>Tổng năng lượng</Text>
            <Text style={[styles.summaryValue, { color: "#4CAF50" }]}>
              {totalKcal} kcal
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.dot}>•</Text>
            <Text style={styles.summaryLabel}>Giá tiền</Text>
            <Text style={styles.summaryValue}>
              {total.toLocaleString("vi-VN")}đ
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.summaryRow}>
            <Text style={styles.dot}>•</Text>
            <Text style={styles.summaryLabel}>Tổng thanh toán</Text>
            <Text
              style={[styles.summaryValue, { color: C.primary, fontWeight: "700" }]}
            >
              {total.toLocaleString("vi-VN")}đ
            </Text>
          </View>
        </View>
        

      )}

      {/* Thanh toán cố định */}
      <CartBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  summaryBox: {
    backgroundColor: "#fff",
    margin: 16,
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    marginBlockEnd: 120,
  },
  summaryTitle: { fontSize: 16, fontWeight: "700", marginBottom: 8, },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  dot: { color: "#9CA3AF", marginRight: 8 },
  summaryLabel: { fontSize: 14, color: "#333", flex: 1 },
  summaryValue: { fontSize: 14, fontWeight: "600", color: "#000" },
  divider: {
    borderTopWidth: 1,
    borderStyle: "dashed",
    borderColor: "#ccc",
    marginVertical: 8,
  },
});
