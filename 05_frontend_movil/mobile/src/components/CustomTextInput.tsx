import React from "react";
import { View, TextInput, Image, StyleSheet } from "react-native";

type Props = {
  image?: any;
  placeholder?: string;
  value?: string;
  keyboardType?: any;
  secureTextEntry?: boolean;
  onChangeText?: (text: string) => void;
};

export default function CustomTextInput({ image, placeholder, value, keyboardType, secureTextEntry, onChangeText }: Props) {
  return (
    <View style={s.container}>
      {image && <Image source={image} style={s.icon} />}
      <TextInput
        style={s.input}
        placeholder={placeholder}
        value={value}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        onChangeText={onChangeText}
      />
    </View>
  );
}

const s = StyleSheet.create({
  container: { flexDirection: "row", alignItems: "center", marginVertical: 8 },
  icon: { width: 22, height: 22, marginRight: 10 },
  input: { flex: 1, borderBottomWidth: 1, borderBottomColor: "#ccc", paddingVertical: 6 }
});
