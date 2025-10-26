import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "../screens/HomeScreen";
import HealthScreen from "../screens/HealthScreen";
import DocsScreen from "../screens/DocsScreen";
import DesignScreen from "../screens/DesignScreen";
import HistoryScreen from "../screens/HistoryScreen";
import FoodDetailScreen from "../screens/FoodDetailScreen";
import theme from "../config/theme";

const C = theme.colors;

// Định nghĩa các tên screen cho type-safe
export type RootTabParamList = {
  Home: undefined;
  Health: undefined;
  Docs: undefined;
  Design: undefined;
  History: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: C.primary,
        tabBarInactiveTintColor: "#9CA3AF",
        tabBarStyle: {
          height: 60,
          paddingBottom: 6,
          paddingTop: 6,
        },
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "home-outline";

          switch (route.name) {
            case "Home":
              iconName = "home-outline";
              break;
            case "Health":
              iconName = "bar-chart-outline";
              break;
            case "Docs":
              iconName = "document-text-outline";
              break;
            case "Design":
              iconName = "create-outline";
              break;
            case "History":
              iconName = "time-outline";
              break;
          }

          return <Ionicons name={iconName} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: "Trang chủ" }}
      />
      <Tab.Screen
        name="Health"
        component={HealthScreen}
        options={{ title: "Chỉ số" }}
      />
      <Tab.Screen
        name="Docs"
        component={DocsScreen}
        options={{ title: "Tài liệu" }}
      />
      <Tab.Screen
        name="Design"
        component={DesignScreen}
        options={{ title: "Thiết kế" }}
      />
      <Tab.Screen
        name="History"
        component={HistoryScreen}
        options={{ title: "Lịch sử" }}
      />
    </Tab.Navigator>
  );
}
