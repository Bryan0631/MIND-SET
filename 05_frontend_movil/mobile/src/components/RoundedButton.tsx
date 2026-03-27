import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function RoundedButton({ text, onPress }: { text: string; onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.btn} onPress={onPress}>
      <Text style={styles.txt}>{text}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: "#1976D2",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: "center"
  },
  txt: { color: "#fff", fontWeight: "600" }
});
