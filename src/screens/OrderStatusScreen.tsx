import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import theme from "../config/theme";
import { ScreenHeader } from "../components/Header/ScreenHeader";
const C = theme.colors;


const STEP_TIMINGS = {
  received: 0,        // bắt đầu
  cooking: 5,         // sau 5 phút
  delivering: 10,     // sau 10 phút
  done: 15,           // sau 15 phút
};

export default function OrderStatusScreen() {
  const navigation = useNavigation();
  const [now, setNow] = useState(Date.now());
  const [orderStart] = useState(Date.now()); 

  
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(timer);
  }, []);

  
  const minutesPassed = Math.floor((now - orderStart) / 60000);

  
  let currentStep = 0;
  if (minutesPassed >= STEP_TIMINGS.done) currentStep = 3;
  else if (minutesPassed >= STEP_TIMINGS.delivering) currentStep = 2;
  else if (minutesPassed >= STEP_TIMINGS.cooking) currentStep = 1;
  else currentStep = 0;

  const steps = [
    { title: "Món ăn đã được nhận", icon: "cube-outline" },
    { title: "Món ăn đang chế biến", icon: "restaurant-outline" },
    { title: "Đang giao món ăn", icon: "bicycle-outline" },
    { title: "Hoàn tất – Đã giao món ăn", icon: "checkmark-circle-outline" },
  ];

  // format thời gian
  const formatTime = (offsetMinutes: number) => {
    const date = new Date(orderStart + offsetMinutes * 60000);
    return date.toLocaleString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView contentContainerStyle={{ padding: 0 }}>
        {/* Header */}
        <ScreenHeader title="Tình trạng đơn hàng"/>

        {/* Ảnh minh họa */}
        <View style={styles.imageBox}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/921/921077.png",
            }}
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        {/* Timeline */}
        <View style={styles.timeline}>
          {steps.map((step, index) => {
            const isActive = index === currentStep;
            const isDone = index < currentStep;
            const isFuture = index > currentStep;
            const color = isDone ? "#4CAF50" : isActive ? C.primary : "#9CA3AF";

            return (
              <View key={index}>
                <View style={styles.step}>
                  <Ionicons name={step.icon as any} size={24} color={color} />
                  <View style={styles.stepText}>
                    <Text
                      style={[
                        styles.stepTitle,
                        { color: isDone || isActive ? C.text : "#999" },
                      ]}
                    >
                      {step.title}
                    </Text>
                    <Text style={styles.stepTime}>
                      {formatTime(Object.values(STEP_TIMINGS)[index])}
                    </Text>
                  </View>
                </View>

                {/* Nút theo dõi */}
                {isActive && index !== steps.length - 1 && (
                  <TouchableOpacity style={styles.trackBtn}>
                    <Ionicons name="time-outline" size={16} color="#fff" />
                    <Text style={styles.trackText}>Đang theo dõi</Text>
                  </TouchableOpacity>
                )}

                {/* Đường nối */}
                {index < steps.length - 1 && (
                  <View
                    style={[
                      styles.line,
                      {
                        borderColor: isDone ? "#4CAF50" : "#ccc",
                      },
                    ]}
                  />
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>

      {/* Nút dưới cùng */}
      <TouchableOpacity
        style={[
          styles.bottomBtn,
          {
            backgroundColor:
              currentStep === steps.length - 1 ? "#4CAF50" : C.primary,
          },
        ]}
        onPress={() => {
          if (currentStep === steps.length - 1) navigation.goBack();
        }}
      >
        <Text style={styles.bottomBtnText}>
          {currentStep === steps.length - 1
            ? "Đã nhận món ăn"
            : "Đơn đang xử lý..."}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({

  imageBox: { alignItems: "center", marginVertical: 20 },
  image: { width: 150, height: 120 },
  timeline: { backgroundColor: "#fff", borderRadius: 12, padding: 16 },
  step: { flexDirection: "row", alignItems: "center", gap: 12 },
  stepText: { flex: 1 },
  stepTitle: { fontSize: 15, fontWeight: "700", color: C.text },
  stepTime: { fontSize: 13, color: "#888" },
  line: {
    height: 30,
    borderLeftWidth: 2,
    borderStyle: "dashed",
    marginLeft: 11,
  },
  trackBtn: {
    flexDirection: "row",
    backgroundColor: C.primary,
    alignSelf: "flex-start",
    alignItems: "center",
    gap: 6,
    marginLeft: 40,
    marginVertical: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  trackText: { color: "#fff", fontSize: 13, fontWeight: "600" },
  bottomBtn: {
    margin: 20,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  bottomBtnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
