import React from "react";
import { View, StyleSheet, ScrollView, StatusBar } from "react-native";
import Header from "../components/Header/HomeHeader";
import theme from "../config/theme";
import RecommendedSection from "../components/sections/ComboSection";
import CustomFoodSection from "../components/sections/FoodSection";
import CartBar from "../components/Cart/CartBar";
import { useState } from "react";
import type { ProductItem } from "../components/Card/ComboCard";
import type { FoodItem } from "../components/Card/FoodCard";
export default function HomeScreen() {
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);
  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        {/* StatusBar: nền xanh, chữ trắng */}
        <StatusBar
          barStyle="light-content"
          backgroundColor={theme.colors.primary}
        />

        <Header />

        <RecommendedSection
          onViewAll={() => console.log("Xem tất cả")}
          onAdd={(item: ProductItem) => console.log("Add:", item.title)}
          onSub={(item: ProductItem) => console.log("Sub:", item.title)}
          
        />

        <CustomFoodSection
          onAdd={(item: FoodItem) => console.log("Add:", item.title)}
          onSub={(item: FoodItem) => console.log("Sub:", item.title)}
        />
        
      </ScrollView>
      <CartBar/>  
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  body: { flex: 1, padding: theme.spacing.lg },
  title: { ...theme.typo.title, color: theme.colors.text },
});
