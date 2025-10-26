// src/components/ScreenHeader.tsx
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import  theme  from "../../config/theme";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
const C = theme.colors;
type ScreenHeaderProps = {
  title: string;
  backgroundColor?: string;
  textColor?: string;
  showBackButton?: boolean;
};

export const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  title,
  backgroundColor = "#fff",
  textColor = "#000",
  showBackButton = true,
}) => {
    const navigation = useNavigation<NativeStackNavigationProp<any>>();
  return (
    <View style={[styles.header, { backgroundColor }]}>
      {showBackButton && (
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={22} color={textColor} />
        </TouchableOpacity>
      )}
      <Text style={[styles.headerTitle, { color: textColor }]}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 50,
    marginBottom: 10,
  },
  backBtn: {
    position: "absolute",
    //top: 50,
    left: 20,
    borderRadius: 20,
    padding: 6,
  },
  headerTitle: { fontSize: 18, fontWeight: "700", color: C.text },
});
