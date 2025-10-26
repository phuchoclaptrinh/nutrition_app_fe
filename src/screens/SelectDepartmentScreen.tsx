import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import theme from "../config/theme";
import { SafeAreaView } from "react-native-safe-area-context";

const C = theme.colors;

const departments = [
  { id: 1, name: "Phẫu thuật tạo hình thẩm mỹ", icon: "face-woman-outline" },
  { id: 2, name: "Nội khoa", icon: "medical-bag" },
  { id: 3, name: "Nhi khoa", icon: "baby-face-outline" },
  { id: 4, name: "Tim mạch", icon: "heart-outline" },
  { id: 5, name: "Răng hàm mặt", icon: "tooth-outline" },
  { id: 6, name: "Dinh dưỡng tiết chế", icon: "food-apple-outline" },
  { id: 7, name: "Hồi sức cấp cứu", icon: "alarm-light-outline" },
  { id: 8, name: "Gây mê", icon: "needle" },
  { id: 9, name: "Chẩn đoán hình ảnh", icon: "file-search-outline" },
];

export default function SelectDepartmentScreen({ navigation }: any) {
  const [selected, setSelected] = useState<number | null>(null);

  const handleSelect = (id: number) => {
    setSelected(id);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#005EB8" }}>
      {/* Header */}
      
      <View style={styles.header}>
        <Text style={styles.title}>Chọn khoa điều trị</Text>
        <Text style={styles.subtitle}>Hãy chọn một khoa điều trị</Text>
      </View>

      {/* Grid danh sách */}
      <FlatList style={styles.formContainer}
        data={departments}
        keyExtractor={(item) => item.id.toString()}
        numColumns={3}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.8}
            style={[
              styles.card,
              selected === item.id && styles.cardActive,
            ]}
            onPress={() => handleSelect(item.id)}
          >
            <MaterialCommunityIcons
              name={item.icon as any}
              size={40}
              color={selected === item.id ? "#fff" : C.primary}
            />
            <Text
              style={[
                styles.cardText,
                selected === item.id && { color: "#fff" },
              ]}
            >
              {item.name}
            </Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.grid}
      />

      {/* Nút tiếp tục */}
      <TouchableOpacity
        style={[
          styles.btn,
          { backgroundColor: selected ? C.primary : "#ccc" },
        ]}
        disabled={!selected}
        onPress={() => navigation.navigate("Main")}
      >
        <Text style={styles.btnText}>Tiếp tục</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    backgroundColor: "#005EB8",
    paddingTop: 60,
    paddingBottom: 24,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: "#fff",
    marginBottom: 4,
  },
  subtitle: { fontSize: 15, color: "#e0e0e0" },
  formContainer: {
    flex: 1,
    backgroundColor: "#fff",
    marginTop: 20,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 24,
  },
  grid: {
    padding: 16,
    paddingBottom: 100,
    justifyContent: "center",
  },
  card: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    margin: 6,
    backgroundColor: "#F5F6F8",
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 8,
  },
  cardActive: {
    backgroundColor: "#005EB8",
  },
  cardText: {
    textAlign: "center",
    fontSize: 13,
    color: "#333",
    fontWeight: "600",
    marginTop: 6,
  },
  btn: {
    position: "absolute",
    bottom: 0,
    left: 5,
    right: 5,
    backgroundColor: C.primary,
    paddingVertical: 16,
    alignItems: "center",
    borderRadius: 14,
  },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
