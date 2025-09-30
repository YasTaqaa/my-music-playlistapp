// src/screens/UploadScreen.tsx
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import * as DocumentPicker from "expo-document-picker";
import { usePlaylist } from "../contexts/PlaylistContext";

const UploadScreen = () => {
  const { addSong } = usePlaylist();

  const pickSong = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: "audio/*",
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      const file = result.assets[0];
      addSong(file.name, file.uri);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Upload Lagu</Text>
      <TouchableOpacity style={styles.button} onPress={pickSong}>
        <Text style={styles.buttonText}>+ Pilih Lagu</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
  button: {
    backgroundColor: "#1DB954",
    padding: 14,
    borderRadius: 8,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});

export default UploadScreen;
