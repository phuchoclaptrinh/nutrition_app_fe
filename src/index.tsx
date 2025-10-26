import React, { JSX } from "react";
import { StatusBar } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import RootNavigator from "./navigation/RootNavigator";
import theme from "./config/theme";
import { CartProvider } from "./context/CartContext";
import CartBar from "./components/Cart/CartBar";
export default function AppEntry() : JSX.Element {
  return (
    <CartProvider>
    <SafeAreaProvider>
      <SafeAreaView edges={['left','right','bottom']} style={{ flex: 1, backgroundColor: "#fff" }}>
        <RootNavigator />
      </SafeAreaView>
    </SafeAreaProvider>
    </CartProvider>
  );
}
