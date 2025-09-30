// src/screens/PlaylistScreen.tsx
import React from "react";
import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { usePlaylist } from "../contexts/PlaylistContext";
import SongItem from "../components/SongItem";

// Definisikan semua screen yang bisa diakses
type AllScreens = {
  MainTabs: undefined;
  Home: undefined;
  Playlist: undefined;
  Upload: undefined;
  PlayMusic: { song: { id: string; name: string; uri: string } };
};

const PlaylistScreen = () => {
  const { songs, removeSong, setCurrentIndex } = usePlaylist();
  const navigation = useNavigation<NavigationProp<AllScreens>>();

  const handlePress = (song: { id: string; name: string; uri: string }, index: number) => {
    setCurrentIndex(index);
    navigation.navigate("PlayMusic", { song });
  };

  const handleDelete = (id: string) => {
    removeSong(id);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <FlatList
        data={songs}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <SongItem
            id={item.id}
            name={item.name}
            uri={item.uri}
            onPress={() => handlePress(item, index)}
            onDelete={() => handleDelete(item.id)}
          />
        )}
        contentContainerStyle={{ padding: 16 }}
      />
    </SafeAreaView>
  );
};

export default PlaylistScreen;