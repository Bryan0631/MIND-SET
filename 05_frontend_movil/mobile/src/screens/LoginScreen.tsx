import React, { useState } from "react";
import { View, Text, StyleSheet, ToastAndroid } from "react-native";
import CustomTextInput from "../components/CustomTextInput";
import RoundedButton from "../components/RoundedButton";
import { useAuth } from "../context/AuthContext";

export default function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("admin123");

  const onLogin = async () => {
    const res = await login(email, password);
    if (!res.success) ToastAndroid.show(res.message || "Error", ToastAndroid.LONG);
  };

  return (
    <View style={s.container}>
      <Text style={s.title}>ADM Mindset</Text>
      <CustomTextInput placeholder="Correo" value={email} onChangeText={setEmail} />
      <CustomTextInput placeholder="Contraseña" value={password} onChangeText={setPassword} secureTextEntry />
      <View style={{ marginTop: 16 }}>
        <RoundedButton text="Iniciar sesión" onPress={onLogin} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: "center" },
  title: { fontSize: 26, marginBottom: 20, textAlign: "center", fontWeight: "700" }
});
