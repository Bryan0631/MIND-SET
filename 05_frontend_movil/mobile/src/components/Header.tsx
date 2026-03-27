import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useAuth } from "../context/AuthContext";

export default function Header({ title }: { title: string }) {
  const { logout, user } = useAuth();
  return (
    <View style={s.container}>
      <Text style={s.title}>{title}</Text>
      <View style={s.right}>
        <Text style={s.role}>{user?.role}</Text>
        <TouchableOpacity onPress={() => logout && logout()}>
          <Text style={s.logout}>Cerrar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: { height: 56, paddingHorizontal: 16, backgroundColor: "#fff", flexDirection: "row", alignItems: "center", justifyContent: "space-between", borderBottomWidth: 1, borderBottomColor: "#eee" },
  title: { fontSize: 18, fontWeight: "700" },
  right: { flexDirection: "row", alignItems: "center" },
  role: { marginRight: 12, color: "#666" },
  logout: { color: "#d32f2f" }
});
