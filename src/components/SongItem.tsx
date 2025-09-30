// src/components/SongItem.tsx
import React from "react";
import { TouchableOpacity, Text, StyleSheet, View, Alert } from "react-native";

type SongItemProps = {
  id: string;
  name: string;
  uri: string;
  index: number;
  onPress: () => void;
  onDelete: () => void;
};

const SongItem: React.FC<SongItemProps> = ({ name, index, onPress, onDelete }) => {
  const showMoreOptions = () => {
    Alert.alert(
      name,
      "Choose an option",
      [
        { text: "Delete", style: "destructive", onPress: onDelete },
        { text: "Cancel", style: "cancel" },
      ]
    )
  }

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
        <View style={styles.cover}>
          <Text style={styles.coverIcon}>🎵</Text>
        </View>
        
        <View style={styles.textContainer}>
          <Text style={styles.title} numberOfLines={1}>{name}</Text>
          <Text style={styles.subtitle} numberOfLines={1}>Track {index + 1}</Text>
        </View>

        <TouchableOpacity 
          style={styles.moreButton}
          onPress={showMoreOptions}
        >
          <Text style={styles.moreIcon}>⋮</Text>
        </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 8,
      paddingVertical: 8,
    },
    cover: {
      width: 56,
      height: 56,
      backgroundColor: "#282828",
      borderRadius: 4,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 12,
    },
    coverIcon: {
      fontSize: 24,
    },
    textContainer: {
      flex: 1,
      marginRight: 12,
    },
    title: {
      fontSize: 16,
      fontWeight: "500",
      color: "#fff",
      marginBottom: 4,
    },
    subtitle: {
      fontSize: 13,
      color: "#b3b3b3",
    },
    moreButton: {
      padding: 8,
    },
    moreIcon: {
      fontSize: 20,
      color: "#b3b3b3",
      fontWeight: 'bold'
    },
  });

export default SongItem;