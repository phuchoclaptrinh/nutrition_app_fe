// src/components/CartBar.tsx
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import theme from "../../config/theme";
import { useCart } from "../../context/CartContext";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
const C = theme.colors;

interface CartBarProps {
  total: number;
  count: number;
  onCheckout?: () => void;
}

export default function CartBar() {
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const { total, count } = useCart();
  if (count === 0) return null;

  return (
    <TouchableOpacity style={styles.container} onPress={() => navigation.navigate("Cart")}>
      <View style={styles.iconWrap}>
        <Image
          source={require("../../../assets/icons/buy.png")}
          style={styles.icon}
        />
        {count > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{count}</Text>
          </View>
        )}
      </View>
      <Text style={styles.newPrice}>{total.toLocaleString()}đ</Text>
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("OrderStatus")}>
        <Text style={styles.btnText}>Thanh toán</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 20, // 👈 nằm trên TabBar
    left: 16,
    right: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    borderRadius: 12,
    backgroundColor: "#FFF2DE",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  info: { flexDirection: "row", alignItems: "center", gap: 8 },
  oldPrice: {
    textDecorationLine: "line-through",
    color: "#9CA3AF",
    marginRight: 8,
  },
  newPrice: { fontSize: 16, fontWeight: "700", color: C.primary },
  btn: {
    backgroundColor: C.primary,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  btnText: { color: "#fff", fontWeight: "600" },
  iconWrap: {
    position: "relative",
  },
   badge: {
    position: "absolute",
    top: -6,
    right: -8,
    backgroundColor: "red",
    borderRadius: 18,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 4,
  },
  icon: {
    width: 28,
    height: 28,
    resizeMode: "contain",
    tintColor: "#000", 
  },
  badgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "700",
  },
});
