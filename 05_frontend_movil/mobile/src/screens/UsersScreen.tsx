import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Modal,
  TextInput,
  ToastAndroid,
  ActivityIndicator,
  Alert
} from "react-native";
import Header from "../components/Header";
import { Api } from "../services/api";
import { User } from "../types";

export default function UsersScreen() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [form, setForm] = useState<Partial<User>>({ role: "user", state: "active" });

  const load = async (isRefresh = false) => {
    try {
      if (isRefresh) setRefreshing(true); else setLoading(true);
      const r = await Api.listUsers();
      if (r.success) {
        setUsers(r.data);
      } else {
        ToastAndroid.show(r.message || "Error al cargar usuarios", ToastAndroid.LONG);
      }
    } catch (e: any) {
      ToastAndroid.show(e?.message || "Error inesperado", ToastAndroid.LONG);
    } finally {
      if (isRefresh) setRefreshing(false); else setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => {
    setEditingUser(null);
    setForm({ role: "user", state: "active" });
    setModalVisible(true);
  };

  const openEdit = (u: User) => {
    setEditingUser(u);
    setForm({
      name: u.name,
      lastname: u.lastname,
      email: u.email,
      phone: u.phone,
      role: u.role,
      state: u.state
    });
    setModalVisible(true);
  };

  const validate = (isEdit: boolean) => {
    if (!form.name || !form.email) {
      ToastAndroid.show("Nombre y email son obligatorios", ToastAndroid.SHORT);
      return false;
    }
    if (!isEdit && !form.password) {
      ToastAndroid.show("Contraseña obligatoria para crear", ToastAndroid.SHORT);
      return false;
    }
    return true;
  };

  const save = async () => {
    const isEdit = !!editingUser;
    if (!validate(isEdit)) return;

    try {
      let r;
      if (isEdit) {
        r = await Api.updateUser(editingUser!.id!, form as Partial<User>);
      } else {
        r = await Api.createUser(form as User);
      }
      ToastAndroid.show(r.message || (isEdit ? "Usuario actualizado" : "Usuario creado"), ToastAndroid.SHORT);
      if (r.success) {
        setModalVisible(false);
        setForm({ role: "user", state: "active" });
        setEditingUser(null);
        load();
      }
    } catch (e: any) {
      ToastAndroid.show(e?.message || "Error al guardar", ToastAndroid.LONG);
    }
  };

  const confirmDelete = (id?: string, name?: string) => {
    if (!id) return;
    Alert.alert(
      "Confirmar eliminación",
      `¿Eliminar al usuario ${name || ""}?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: async () => {
            const r = await Api.deleteUser(id);
            if (!r.success) ToastAndroid.show(r.message || "No se pudo eliminar", ToastAndroid.LONG);
            load();
          }
        }
      ]
    );
  };

  const renderItem = ({ item }: { item: User }) => (
    <View style={s.row}>
      <View>
        <Text style={s.name}>{item.name} {item.lastname}</Text>
        <Text style={s.small}>{item.email} • {item.role}</Text>
      </View>
      <View style={{ flexDirection: "row", gap: 8 }}>
        <TouchableOpacity onPress={() => openEdit(item)} style={s.edit}><Text style={{ color: "#fff" }}>Editar</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => confirmDelete(item.id, item.name)} style={s.delete}><Text style={{ color: "#fff" }}>Eliminar</Text></TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <Header title="Usuarios" />
      <View style={s.container}>
        <TouchableOpacity style={s.addBtn} onPress={openCreate}>
          <Text style={{ color: "#fff" }}>{editingUser ? "Nuevo Usuario" : "Crear Usuario"}</Text>
        </TouchableOpacity>

        {loading ? (
          <View style={s.center}> 
            <ActivityIndicator size="large" color="#1976D2" />
          </View>
        ) : users.length === 0 ? (
          <View style={s.center}> 
            <Text style={{ color: "#666" }}>No hay usuarios</Text>
          </View>
        ) : (
          <FlatList
            data={users}
            keyExtractor={(i) => i.id || Math.random().toString()}
            renderItem={renderItem}
            refreshing={refreshing}
            onRefresh={() => load(true)}
          />
        )}
      </View>

      <Modal visible={modalVisible} animationType="slide">
        <View style={{ flex: 1, padding: 16 }}>
          <Text style={{ fontSize: 18, fontWeight: "700" }}>{editingUser ? "Editar Usuario" : "Crear Usuario"}</Text>
          <TextInput placeholder="Nombre" value={form.name} onChangeText={t => setForm({ ...form, name: t })} style={s.input} />
          <TextInput placeholder="Apellido" value={form.lastname} onChangeText={t => setForm({ ...form, lastname: t })} style={s.input} />
          <TextInput placeholder="Email" autoCapitalize="none" keyboardType="email-address" value={form.email} onChangeText={t => setForm({ ...form, email: t })} style={s.input} />
          {!editingUser && (
            <TextInput placeholder="Contraseña" secureTextEntry value={form.password} onChangeText={t => setForm({ ...form, password: t })} style={s.input} />
          )}
          <TextInput placeholder="Teléfono" keyboardType="phone-pad" value={form.phone} onChangeText={t => setForm({ ...form, phone: t })} style={s.input} />
          <TextInput placeholder="Rol (admin/user)" autoCapitalize="none" value={form.role} onChangeText={t => setForm({ ...form, role: t as any })} style={s.input} />
          <TextInput placeholder="Estado (active/inactive)" autoCapitalize="none" value={form.state} onChangeText={t => setForm({ ...form, state: t as any })} style={s.input} />

          <TouchableOpacity style={s.saveBtn} onPress={save}><Text style={{ color: "#fff" }}>{editingUser ? "Guardar cambios" : "Guardar"}</Text></TouchableOpacity>
          <TouchableOpacity onPress={() => { setModalVisible(false); setEditingUser(null); }} style={{ marginTop: 8 }}><Text>Cancelar</Text></TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  addBtn: { backgroundColor: "#1976D2", padding: 12, borderRadius: 8, alignItems: "center", marginBottom: 12 },
  row: { backgroundColor: "#fff", padding: 12, borderRadius: 8, flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8, borderWidth: 1, borderColor: "#eee" },
  name: { fontWeight: "700" },
  small: { color: "#666", marginTop: 4 },
  edit: { backgroundColor: "#0288D1", paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6 },
  delete: { backgroundColor: "#d32f2f", paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6 },
  input: { borderBottomWidth: 1, borderBottomColor: "#ccc", marginVertical: 12, paddingVertical: 8 },
  saveBtn: { backgroundColor: "#388E3C", padding: 12, alignItems: "center", borderRadius: 8 }
});
