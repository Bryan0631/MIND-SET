import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useAuth } from "../context/AuthContext";
import Header from "../components/Header";

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  return (
    <View style={{ flex: 1 }}>
      <Header title="Mi Perfil" />
      <View style={s.container}>
        <View style={s.card}>
          <Text style={s.label}>Email</Text>
          <Text style={s.value}>{user?.email || "N/A"}</Text>
        </View>
        <View style={s.card}>
          <Text style={s.label}>Rol</Text>
          <Text style={s.value}>{user?.role === "admin" ? "Administrador" : "Usuario"}</Text>
        </View>
        <TouchableOpacity style={s.logoutBtn} onPress={logout}>
          <Text style={s.logoutText}>Cerrar sesión</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { backgroundColor: "#f5f5f5", padding: 16, borderRadius: 8, marginBottom: 16 },
  label: { fontSize: 12, color: "#999", marginBottom: 4 },
  value: { fontSize: 16, fontWeight: "600", color: "#333" },
  logoutBtn: { backgroundColor: "#D32F2F", padding: 14, borderRadius: 8, alignItems: "center", marginTop: 20 },
  logoutText: { color: "#fff", fontSize: 16, fontWeight: "600" }
});
