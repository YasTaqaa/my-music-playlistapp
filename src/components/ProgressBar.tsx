// src/components/ProgressBar.tsx
import React from "react";
import { View, StyleSheet } from "react-native";

type Props = {
  progress: number; // 0 → 1
};

const ProgressBar: React.FC<Props> = ({ progress }) => {
  return (
    <View style={styles.container}>
      <View style={[styles.bar, { width: `${progress * 100}%` }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 6,
    width: "100%",
    backgroundColor: "#ddd",
    borderRadius: 3,
    overflow: "hidden",
    marginVertical: 16,
  },
  bar: {
    height: "100%",
    backgroundColor: "#1DB954",
  },
});

export default ProgressBar;
