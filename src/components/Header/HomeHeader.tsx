import React from "react";
import { View, Text, Image, TextInput, StyleSheet } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import theme from "../../config/theme";

export default function Header() {
  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        {/* user info */}
        <View style={styles.user}>
          <Image
            source={{ uri: "https://i.pravatar.cc/80?img=12" }}
            style={styles.avatar}
          />
          <Text style={styles.name}>Nguyễn Văn A</Text>
        </View>

        {/* actions */}
        <View style={styles.actions}>
          <Ionicons
            name="notifications-outline"
            size={22}
            color="#fff"
            style={{ marginRight: 16 }}
          />
          <MaterialCommunityIcons
            name="shopping-outline"
            size={22}
            color="#fff"
          />
        </View>
      </View>

      {/* search bar */}
      <View style={styles.search}>
        <Ionicons
          name="search"
          size={18}
          color="#2c5f91"
          style={{ marginLeft: 12 }}
        />
        <TextInput
          placeholder="Tìm kiếm"
          placeholderTextColor={theme.colors.muted}
          style={styles.input}
          returnKeyType="search"
        />
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  wrap: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: 50, // 👈 để chừa chỗ cho StatusBar
    paddingBottom: theme.spacing.lg,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  user: { flexDirection: "row", alignItems: "center" },
  avatar: { width: 28, height: 28, borderRadius: 14, marginRight: 8 } ,
  name: { ...theme.typo.title, color: theme.colors.white },
  actions: { flexDirection: "row", alignItems: "center" },
  search: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.white,
    borderRadius: 10,
    height: 40,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  input: {
    flex: 1,
    paddingHorizontal: theme.spacing.sm,
    ...theme.typo.body,
    color: theme.colors.text,
  },
});
