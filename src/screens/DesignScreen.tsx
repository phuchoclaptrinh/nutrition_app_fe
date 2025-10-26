import React, { useCallback } from "react";
import { View, Text, StatusBar, StyleSheet } from "react-native";
import { useFocusEffect } from "@react-navigation/native";

export default function DesignScreen() {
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

  return (
    <View style={styles.container}>
      <Text style={styles.text}> Tự thiết kế món ăn</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#fff" },
  text: { fontSize: 18, color: "#111" },
});
