// theme.ts
import { TextStyle, ViewStyle, ImageStyle } from "react-native";

export type Theme = {
  colors: {
    primary: string;
    bg: string;
    text: string;
    white: string;
    border: string;
    muted: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  radius: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  typo: {
    title: TextStyle;
    body: TextStyle;
  };
};

const colors: Theme["colors"] = {
  primary: "#03559F",
  bg: "#F3F6FA",
  text: "#1A3F63",
  white: "#FFF",
  border: "#E5E7EB",
  muted: "#8AA7C6",
};

const spacing: Theme["spacing"] = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 };
const radius: Theme["radius"] = { sm: 6, md: 10, lg: 12, xl: 16 };

const typo: Theme["typo"] = {
  title: { fontSize: 16, fontWeight: "600" },
  body: { fontSize: 14, fontWeight: "400" },
};

const theme: Theme = { colors, spacing, radius, typo };

export default theme;
