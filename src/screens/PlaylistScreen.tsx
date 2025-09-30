// src/screens/PlaylistScreen.tsx
import React, { useState } from "react";
import { FlatList, View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { usePlaylist } from "../contexts/PlaylistContext";
import SongItem from "../components/SongItem";

type Song = { id: string; name: string; uri: string };

const PlaylistScreen = () => {
  const { songs, removeSong, playSong, toggleShuffle } = usePlaylist();
  const navigation = useNavigation<NavigationProp<any>>();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSongs = songs.filter(song =>
    song.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePress = (song: Song) => {
    playSong(song, songs); // Mainkan lagu yg dipilih dari daftar lengkap
    navigation.navigate("PlayMusic");
  };

  const handleDelete = (id: string, name: string) => {
    Alert.alert(
      "Delete Song",
      `Are you sure you want to delete "${name}"?`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: () => removeSong(id) }
      ]
    );
  };

  const handlePlayAll = () => {
    if (songs.length > 0) {
      playSong(songs[0], songs);
      navigation.navigate("PlayMusic");
    }
  };

  const handleShufflePlay = () => {
    if (songs.length > 0) {
      toggleShuffle().then(() => {
        const randomIndex = Math.floor(Math.random() * songs.length);
        playSong(songs[randomIndex], songs);
        navigation.navigate("PlayMusic");
      });
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <Text style={styles.headerTitle}>Your Library</Text>
              <TouchableOpacity 
                style={styles.addButton}
                onPress={() => navigation.navigate('Upload')}
              >
                <Text style={styles.addButtonText}>➕</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.searchContainer}>
              <Text style={styles.searchIcon}>🔍</Text>
              <TextInput
                style={styles.searchInput}
                placeholder="Search in your library"
                placeholderTextColor="#888"
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity onPress={() => setSearchQuery("")}>
                  <Text style={styles.clearIcon}>✕</Text>
                </TouchableOpacity>
              )}
            </View>

            {songs.length > 0 && (
              <>
                <View style={styles.playlistHeader}>
                  <View style={styles.playlistCover}>
                    <Text style={styles.playlistCoverIcon}>🎵</Text>
                  </View>
                  <View style={styles.playlistInfo}>
                    <Text style={styles.playlistTitle}>My Playlist</Text>
                    <Text style={styles.playlistStats}>
                      {songs.length} {songs.length === 1 ? 'song' : 'songs'}
                    </Text>
                  </View>
                </View>

                <View style={styles.actionButtons}>
                  <TouchableOpacity 
                    style={[styles.actionButton, styles.playButton]}
                    onPress={handlePlayAll}
                  >
                    <Text style={styles.playButtonText}>▶ Play</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={styles.actionButton}
                    onPress={handleShufflePlay}
                  >
                    <Text style={styles.actionButtonText}>🔀 Shuffle</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </>
        }
        data={filteredSongs}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <SongItem
            id={item.id}
            name={item.name}
            uri={item.uri}
            index={index}
            onPress={() => handlePress(item)}
            onDelete={() => handleDelete(item.id, item.name)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📚</Text>
            <Text style={styles.emptyTitle}>Your library is empty</Text>
            <Text style={styles.emptySubtitle}>
              Start building your music collection
            </Text>
            <TouchableOpacity 
              style={styles.emptyButton}
              onPress={() => navigation.navigate('Upload')}
            >
              <Text style={styles.emptyButtonText}>Upload Music</Text>
            </TouchableOpacity>
          </View>
        }
        contentContainerStyle={styles.scrollContent}
      />
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#121212",
    },
    scrollContent: {
      paddingBottom: 80,
      paddingHorizontal: 16,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingTop: 16,
      paddingBottom: 12,
    },
    headerTitle: {
      fontSize: 24,
      fontWeight: "bold",
      color: "#fff",
    },
    addButton: {
      width: 36,
      height: 36,
      justifyContent: "center",
      alignItems: "center",
    },
    addButtonText: {
      fontSize: 24,
      color: "#fff",
    },
    searchContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#282828",
      marginVertical: 12,
      paddingHorizontal: 12,
      borderRadius: 8,
      height: 48,
    },
    searchIcon: {
      fontSize: 18,
      marginRight: 8,
    },
    searchInput: {
      flex: 1,
      color: "#fff",
      fontSize: 16,
    },
    clearIcon: {
      fontSize: 20,
      color: "#888",
      paddingHorizontal: 8,
    },
    playlistHeader: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 16,
    },
    playlistCover: {
      width: 100,
      height: 100,
      backgroundColor: "#282828",
      borderRadius: 8,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 16,
    },
    playlistCoverIcon: {
      fontSize: 40,
    },
    playlistInfo: {
      flex: 1,
    },
    playlistTitle: {
      fontSize: 20,
      fontWeight: "bold",
      color: "#fff",
      marginBottom: 4,
    },
    playlistStats: {
      fontSize: 14,
      color: "#b3b3b3",
    },
    actionButtons: {
      flexDirection: "row",
      marginBottom: 16,
      gap: 12,
    },
    actionButton: {
      flex: 1,
      paddingVertical: 12,
      borderRadius: 24,
      alignItems: "center",
      backgroundColor: "#282828",
    },
    playButton: {
      backgroundColor: "#1DB954",
    },
    playButtonText: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "bold",
    },
    actionButtonText: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "600",
    },
    emptyState: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: 60,
    },
    emptyIcon: {
      fontSize: 80,
      marginBottom: 16,
    },
    emptyTitle: {
      fontSize: 20,
      fontWeight: "bold",
      color: "#fff",
      marginBottom: 8,
      textAlign: "center",
    },
    emptySubtitle: {
      fontSize: 14,
      color: "#b3b3b3",
      textAlign: "center",
      marginBottom: 24,
    },
    emptyButton: {
      backgroundColor: "#1DB954",
      paddingVertical: 12,
      paddingHorizontal: 32,
      borderRadius: 24,
    },
    emptyButtonText: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "bold",
    },
  });

export default PlaylistScreen;