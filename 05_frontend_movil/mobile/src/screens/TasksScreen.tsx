import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, TextInput, ActivityIndicator, Alert } from "react-native";
import Header from "../components/Header";
import { Api } from "../services/api";
import { Task } from "../types";

export default function TasksScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = async (isRefresh = false) => {
    try {
      if (isRefresh) setRefreshing(true); else setLoading(true);
      const r = await Api.listTasks();
      if (r.success) setTasks(r.data);
    } finally {
      if (isRefresh) setRefreshing(false); else setLoading(false);
    }
  };
  useEffect(() => { load(); }, []);

  const create = async () => {
    if (!title) return;
    await Api.createTask({ title });
    setTitle("");
    load();
  };

  const toggleDone = async (t: Task) => {
    await Api.updateTask(t.id!, { status: t.status === "done" ? "pending" : "done" });
    load();
  };

  return (
    <View style={{ flex: 1 }}>
      <Header title="Tareas" />
      <View style={s.container}>
        <View style={{ flexDirection: "row" }}>
          <TextInput placeholder="Título tarea" value={title} onChangeText={setTitle} style={s.input} />
          <TouchableOpacity style={s.addBtn} onPress={create}><Text style={{ color: "#fff" }}>Agregar</Text></TouchableOpacity>
        </View>
        {loading ? (
          <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
            <ActivityIndicator size="large" color="#1976D2" />
          </View>
        ) : tasks.length === 0 ? (
          <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
            <Text style={{ color: "#666" }}>No hay tareas</Text>
          </View>
        ) : (
          <FlatList
            data={tasks}
            keyExtractor={i => i.id || ""}
            refreshing={refreshing}
            onRefresh={() => load(true)}
            renderItem={({ item }) => (
              <View style={s.row}>
                <View>
                  <Text style={{ fontWeight: "700" }}>{item.title}</Text>
                  <Text style={{ color: "#666" }}>{item.status}</Text>
                </View>
                <View style={{ flexDirection: "row", gap: 8 }}>
                  <TouchableOpacity onPress={() => toggleDone(item)} style={s.action}><Text style={{ color: "#fff" }}>{item.status === "done" ? "Reabrir" : "Completar"}</Text></TouchableOpacity>
                  <TouchableOpacity onPress={() => Alert.alert("Confirmar", "¿Eliminar tarea?", [ { text: "Cancelar", style: "cancel" }, { text: "Eliminar", style: "destructive", onPress: async () => { if (item.id) { await Api.deleteTask(item.id); load(); } } } ])} style={s.delete}><Text style={{ color: "#fff" }}>Eliminar</Text></TouchableOpacity>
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
