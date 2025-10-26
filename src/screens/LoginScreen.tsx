import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import theme from "../config/theme";
import { SafeAreaView } from "react-native-safe-area-context";

const C = theme.colors;

export default function LoginScreen({ navigation }: any) {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");

  const handleLogin = () => {
    if (!name || !code) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }
    navigation.navigate("Department"); // ✅ hoặc màn hình chính sau khi đăng nhập
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1, backgroundColor: "#fff", }}  showsVerticalScrollIndicator={false}>
          {/* Vùng trên (ảnh + nền xanh) */}
          <View style={styles.header}>
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/857/857681.png",
              }}
              style={styles.image}
              resizeMode="contain"
            />
          </View>

          {/* Form đăng nhập */}
          <View style={styles.formContainer}>
            <Text style={styles.title}>Đăng nhập</Text>
            <Text style={styles.subtitle}>Hãy đăng nhập để bắt đầu đặt món ăn!</Text>

            <View style={{ marginTop: 24 }}>
              <Text style={styles.label}>Họ và tên</Text>
              <TextInput
                placeholder="Nguyễn Văn A"
                value={name}
                onChangeText={setName}
                style={styles.input}
              />

              <Text style={[styles.label, { marginTop: 16 }]}>Mã hồ sơ</Text>
              <TextInput
                placeholder="10050"
                value={code}
                onChangeText={setCode}
                keyboardType="numeric"
                style={styles.input}
              />

              <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
                <Text style={styles.loginText}>Đăng nhập</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#005EB8",
    alignItems: "center",
    justifyContent: "center",
    height: 260,
    //borderBottomLeftRadius: 40,
    //borderBottomRightRadius: 40,
  },
  image: { width: 120, height: 120, marginTop: 30 },
  formContainer: {
    flex: 1,
    backgroundColor: "#fff",
    marginTop: -30,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#000",
  },
  subtitle: {
    fontSize: 15,
    color: "#555",
    marginTop: 6,
  },
  label: {
    fontSize: 14,
    color: "#333",
    fontWeight: "600",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    backgroundColor: "#fff",
  },
  loginBtn: {
    backgroundColor: "#005EB8",
    borderRadius: 10,
    marginTop: 24,
    paddingVertical: 14,
    alignItems: "center",
  },
  loginText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
