import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, TextInput, ActivityIndicator, Alert } from "react-native";
import Header from "../components/Header";
import { Api } from "../services/api";
import { Training } from "../types";

export default function TrainingsScreen() {
  const [list, setList] = useState<Training[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = async (isRefresh = false) => {
    try {
      if (isRefresh) setRefreshing(true); else setLoading(true);
      const r = await Api.listTrainings();
      if (r.success) setList(r.data);
    } finally {
      if (isRefresh) setRefreshing(false); else setLoading(false);
    }
  };
  useEffect(() => { load(); }, []);

  const create = async () => {
    if (!title) return;
    await Api.createTraining({ title });
    setTitle("");
    load();
  };

  const toggle = async (t: Training) => {
    await Api.updateTraining(t.id!, { completed: !t.completed });
    load();
  };

  return (
    <View style={{ flex: 1 }}>
      <Header title="Capacitaciones" />
      <View style={s.container}>
        <View style={{ flexDirection: "row" }}>
          <TextInput placeholder="Título capacitación" value={title} onChangeText={setTitle} style={s.input} />
          <TouchableOpacity style={s.addBtn} onPress={create}><Text style={{ color: "#fff" }}>Agregar</Text></TouchableOpacity>
        </View>
        {loading ? (
          <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
            <ActivityIndicator size="large" color="#1976D2" />
          </View>
        ) : list.length === 0 ? (
          <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
            <Text style={{ color: "#666" }}>No hay capacitaciones</Text>
          </View>
        ) : (
          <FlatList
            data={list}
            keyExtractor={i => i.id || ""}
            refreshing={refreshing}
            onRefresh={() => load(true)}
            renderItem={({ item }) => (
              <View style={s.row}>
                <View><Text style={{ fontWeight: "700" }}>{item.title}</Text><Text style={{ color: "#666" }}>{item.completed ? "Completada" : "Pendiente"}</Text></View>
                <View style={{ flexDirection: "row", gap: 8 }}>
                  <TouchableOpacity onPress={() => toggle(item)} style={s.action}><Text style={{ color: "#fff" }}>{item.completed ? "Marcar pendiente" : "Marcar completada"}</Text></TouchableOpacity>
                  <TouchableOpacity onPress={() => Alert.alert("Confirmar", "¿Eliminar capacitación?", [ { text: "Cancelar", style: "cancel" }, { text: "Eliminar", style: "destructive", onPress: async () => { if (item.id) { await Api.deleteTraining(item.id); load(); } } } ])} style={s.delete}><Text style={{ color: "#fff" }}>Eliminar</Text></TouchableOpacity>
                </View>
              </View>
            )}
          />
        )}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  input: { flex: 1, borderBottomWidth: 1, borderBottomColor: "#ccc", paddingVertical: 8 },
  addBtn: { backgroundColor: "#1976D2", padding: 10, borderRadius: 8, justifyContent: "center" },
  row: { backgroundColor: "#fff", padding: 12, borderRadius: 8, marginBottom: 8, flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderWidth: 1, borderColor: "#eee" },
  action: { backgroundColor: "#388E3C", padding: 8, borderRadius: 6 },
  delete: { backgroundColor: "#d32f2f", padding: 8, borderRadius: 6 }
});
