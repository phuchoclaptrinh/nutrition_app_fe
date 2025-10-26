import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from "react-native";
import theme from "../../config/theme";

const C = theme.colors;
interface TabItem {
    key : string;
    label : string;
    icon: any;
}
const DEFAULT_TABS: TabItem[] = [
    {
        key: "main",
        label: "Món chính",
        icon: require("../../../assets/icons/chicken.png"),
    },
    {
        key: "side",
        label: "Món phụ",
        icon: require("../../../assets/icons/side.png"),
    },
    {
        key: "vegetable",
        label: "Món rau",
        icon: require("../../../assets/icons/vegetable.png"),
    },
    {
        key: "other",
        label: "Món khác",
        icon: require("../../../assets/icons/other.png"),
    },
    {
        key: "dessert",
        label: "Tráng miệng",
        icon: require("../../../assets/icons/dessert.png"),
    },
];
interface CategoryTabsProps {
    tabs?: TabItem[];
    onChange?: (tab: TabItem) => void;
}
export default function CategoryTabs({
    tabs = DEFAULT_TABS,
    onChange,
} : CategoryTabsProps) {
    const [active, setActive] = useState<string>(tabs[0].key);

  return (
    <ScrollView horizontal 
                showsHorizontalScrollIndicator={false} 
                contentContainerStyle={styles.wrap}>
      {tabs.map((tab) => {
        const isActive = active === tab.key;
        return (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tab, isActive && styles.activeTab]}
            onPress={() => {setActive(tab.key);
                            onChange?.(tab);}}
          >
        
        {isActive ? (
          <View style={styles.iconWrap}>
            <Image
               source={tab.icon}
               style={{ width: 28, height: 28, tintColor: C.primary }}
      />
          </View>
        ) : (
            <Image
               source={tab.icon}
               style={{ width: 28, height: 28, tintColor: "#6B7280", marginRight: 8, marginLeft: 8,  }}
    />
  )}
            <Text style={[styles.text, isActive && styles.activeText]}>{tab.label}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );

}
const styles = StyleSheet.create({
  wrap: { flexDirection: "row", gap: 12 },
  tab: {
    flexDirection: "row", // 👈 để icon và text nằm cùng hàng
    alignItems: "center",
    paddingVertical: 3,
    paddingHorizontal: 3,
    borderRadius: 40,
    backgroundColor: "#E5E7EB",
  },
  iconWrap: {
  width: 45,
  height: 45,
  borderRadius: 30,
  backgroundColor: "#fff",
  alignItems: "center",
  justifyContent: "center",
  marginRight: 8,
},

  activeTab: { backgroundColor: C.primary },
  text: { fontSize: 14, color: "#6B7280", fontWeight: "600" , marginRight: 18},
  activeText: { color: "#fff" },
});
