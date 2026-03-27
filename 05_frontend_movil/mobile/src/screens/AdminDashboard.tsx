import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Header from "../components/Header";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../navigation";
import { useNavigation } from "@react-navigation/native";

export default function AdminDashboard() {
  const nav = useNavigation<StackNavigationProp<RootStackParamList>>();
  return (
    <View style={{ flex: 1 }}>
      <Header title="Panel Admin" />
      <View style={s.container}>
        <TouchableOpacity style={s.card} onPress={() => nav.navigate("Users")}>
          <Text style={s.cardTitle}>Gestión de Usuarios</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.card} onPress={() => nav.navigate("Tasks")}>
          <Text style={s.cardTitle}>Asignación de Tareas</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.card} onPress={() => nav.navigate("Trainings")}>
          <Text style={s.cardTitle}>Capacitaciones</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.card} onPress={() => nav.navigate("Profile")}>
          <Text style={s.cardTitle}>Mi Perfil</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  card: { backgroundColor: "#fff", padding: 16, borderRadius: 8, borderWidth: 1, borderColor: "#eee", marginBottom: 12 },
  cardTitle: { fontSize: 16, fontWeight: "600" }
});
