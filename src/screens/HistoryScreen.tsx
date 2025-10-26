import React, { useState } from "react";
import { useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
  StatusBar,
  ScrollView,
} from "react-native";
import theme from "../config/theme";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { useNavigation } from "@react-navigation/native";
import { ScreenHeader } from "../components/Header/ScreenHeader";
const C = theme.colors;

// Mock data mẫu
const MOCK_ORDERS = [
  {
    id: "ORD20251008001",
    date: "09:05 AM, 20/7/2025",
    status: "delivered",
    total: 300000,
    total_kcal: 100,
    items: [
      {
        id: "1",
        name: "Combo 1",
        desc: "Cá rán, cơm rang, thịt kho",
        image: "https://cdn-icons-png.flaticon.com/512/2921/2921822.png",
        weight: "200 gram",
        kcal: "50 kcal",
        price: 150000,
      },
      {
        id: "2",
        name: "Cá kho",
        desc: "Cá kho tộ, rau thơm",
        image: "https://cdn-icons-png.flaticon.com/512/2921/2921822.png",
        weight: "200 gram",
        kcal: "50 kcal",
        price: 150000,
      },
    ],
  },
  {
    id: "ORD20251007001",
    date: "09:05 AM, 15/7/2025",
    status: "delivered",
    total: 300000,
    total_kcal: 100,
    items: [
      {
        id: "1",
        name: "Combo 1",
        desc: "Cá rán, cơm rang, thịt kho",
        image: "https://cdn-icons-png.flaticon.com/512/2921/2921822.png",
        weight: "200 gram",
        kcal: "50 kcal",
        price: 150000,
      },
    ],
  },
];

export default function HistoryScreen() {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState("delivered");
  useFocusEffect(
      useCallback(() => {
        // Khi màn Health được focus → đổi status bar icon đen
        StatusBar.setBarStyle("dark-content");
  
        return () => {
          // Khi rời màn Health → reset về mặc định (trắng ở Home)
          StatusBar.setBarStyle("light-content");
        };
      }, [])
    );
  const renderOrderCard = (order: any) => (
    <View key={order.id} style={styles.orderCard}>
      {/* Ngày */}
      <View style={styles.orderHeader}>
        <Ionicons name="time-outline" size={16} color="#888" />
        <Text style={styles.orderDate}>{order.date}</Text>
      </View>

      {/* Danh sách món */}
      {order.items.map((item: any, index: number) => (
        <View key={index} style={styles.itemRow}>
          <Image source={{ uri: item.image }} style={styles.itemImage} />
          <View style={{ flex: 1 }}>
            <Text style={styles.itemTitle}>{item.name}</Text>
            <Text style={styles.itemDesc}>{item.desc}</Text>
            <View style={styles.tagRow}>
              <View style={[styles.tag, { borderColor: "#FF4D4F" }]}>
                <Text style={[styles.tagText, { color: "#FF4D4F" }]}>
                  {item.weight}
                </Text>
              </View>
              <View style={[styles.tag, { borderColor: "#4CAF50" }]}>
                <Text style={[styles.tagText, { color: "#4CAF50" }]}>
                  {item.kcal}
                </Text>
              </View>
            </View>
            <Text style={styles.itemPrice}>
              {item.price.toLocaleString("vi-VN")}đ
            </Text>
          </View>
        </View>
      ))}

      {/* Tổng kết */}
      <View style={styles.summaryBox}>
        <Text style={styles.summaryText}>
          {order.items.length} món
        </Text>

        <View style={styles.summaryRow}>
          <Text style={styles.dot}>•</Text>
          <Text style={styles.summaryLabel}>Tổng năng lượng</Text>
          <Text style={[styles.summaryValue, { color: "#4CAF50" }]}>
            {order.total_kcal} kcal
          </Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.dot}>•</Text>
          <Text style={styles.summaryLabel}>Tổng thanh toán</Text>
          <Text style={[styles.summaryValue, { color: C.primary }]}>
            {order.total.toLocaleString("vi-VN")}đ
          </Text>
        </View>

        {/* Nút hành động */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.rateBtn}>
            <Text style={styles.rateText}>Đánh giá</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.reorderBtn}>
            <Text style={styles.reorderText}>Đặt lại</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* Header */}
      <ScreenHeader
        title="Lịch sử đặt món ăn"
      />

      {/* Tabs */}
      <View style={styles.tabRow}>
        {[
          { key: "pending", label: "Đang đặt" },
          { key: "delivered", label: "Đã giao" },
          { key: "rated", label: "Đánh giá" },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.key}
            onPress={() => setActiveTab(tab.key)}
            style={styles.tabItem}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab.key && { color: C.primary, fontWeight: "700" },
              ]}
            >
              {tab.label}
            </Text>
            {activeTab === tab.key && <View style={styles.tabUnderline} />}
          </TouchableOpacity>
        ))}
      </View>

      {/* Danh sách đơn */}
      <FlatList
        data={MOCK_ORDERS}
        renderItem={({ item }) => renderOrderCard(item)}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  
  tabRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  tabItem: { alignItems: "center", paddingVertical: 10 },
  tabText: { fontSize: 14, color: "#777" },
  tabUnderline: {
    width: 40,
    height: 2,
    backgroundColor: C.primary,
    marginTop: 4,
    borderRadius: 2,
  },
  orderCard: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginVertical: 10,
    padding: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  orderHeader: { flexDirection: "row", alignItems: "center", gap: 6 },
  orderDate: { color: "#777", fontSize: 13 },
  itemRow: { flexDirection: "row", marginTop: 12, gap: 10 },
  itemImage: { width: 60, height: 60, borderRadius: 8 },
  itemTitle: { fontWeight: "700", fontSize: 15, color: C.text },
  itemDesc: { color: "#555", fontSize: 13 },
  tagRow: { flexDirection: "row", marginTop: 6, gap: 6 },
  tag: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  tagText: { fontSize: 11, fontWeight: "600" },
  itemPrice: {
    color: C.primary,
    fontWeight: "700",
    marginTop: 6,
    fontSize: 14,
  },
  summaryBox: {
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingTop: 10,
  },
  summaryText: { fontSize: 13, color: "#333", marginBottom: 4 },
  summaryRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  dot: { color: "#999", marginRight: 8 },
  summaryLabel: { fontSize: 13, color: "#555", flex: 1 },
  summaryValue: { fontSize: 14, fontWeight: "600" },
  actionRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 10,
  },
  rateBtn: {
    borderWidth: 1,
    borderColor: "#ccc",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  rateText: { color: "#000", fontWeight: "600", fontSize: 13 },
  reorderBtn: {
    backgroundColor: C.primary,
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  reorderText: { color: "#fff", fontWeight: "600", fontSize: 13 },
});
