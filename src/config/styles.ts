import { StyleSheet } from "react-native";
import theme from "./theme"
const C = theme.colors;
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