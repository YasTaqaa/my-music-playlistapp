// src/components/SongItem.tsx
import React from "react";
import { TouchableOpacity, Text, StyleSheet, View } from "react-native";

type SongItemProps = {
  id: string;
  name: string;
  uri: string;
  onPress?: () => void;
  onDelete?: () => void;
};

const SongItem: React.FC<SongItemProps> = ({ id, name, uri, onPress, onDelete }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.content} onPress={onPress}>
        <View style={styles.textContainer}>
          <Text style={styles.title}>{name}</Text>
          <Text style={styles.uri} numberOfLines={1}>{uri}</Text>
        </View>
      </TouchableOpacity>
      
      {onDelete && (
        <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
          <Text style={styles.deleteText}>🗑️</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
    overflow: "hidden",
  },
  content: {
    flex: 1,
    padding: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },
  uri: {
    fontSize: 12,
    color: "#555",
  },
  deleteButton: {
    padding: 12,
    paddingHorizontal: 16,
    backgroundColor: "#ff4444",
    justifyContent: "center",
    alignItems: "center",
  },
  deleteText: {
    fontSize: 20,
  },
});

export default SongItem;