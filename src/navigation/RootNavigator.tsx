import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import BottomTabNavigator, { RootTabParamList } from "./BottomTabNavigator";
import FoodDetailScreen from "../screens/FoodDetailScreen";
import CartScreen from "../screens/CartScreen";
import OrderStatusScreen from "../screens/OrderStatusScreen";
import HistoryScreen from "../screens/HistoryScreen";
import HealthScreen from "../screens/HealthScreen";
import LoginScreen from "../screens/LoginScreen";
import SelectDepartmentScreen from "../screens/SelectDepartmentScreen";

export type RootStackParamList = {
  Login: undefined;
  Department: undefined;
  Main: undefined;
  FoodDetail: undefined; 
  Cart: undefined;
  OrderStatus: undefined;
  History: undefined;
  Health: undefined;
  
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Department" component={SelectDepartmentScreen} />
        <Stack.Screen name="Main" component={BottomTabNavigator} />
        <Stack.Screen name="FoodDetail" component={FoodDetailScreen} options={{ title: "Chi tiết combo" }} />
        <Stack.Screen name="Cart" component={CartScreen} /> 
        <Stack.Screen name="OrderStatus" component={OrderStatusScreen}/>
        <Stack.Screen name="History" component={HistoryScreen}/>
        <Stack.Screen name="Health" component={HealthScreen}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
