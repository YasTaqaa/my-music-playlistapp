// src/screens/HomeScreen.tsx
import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { usePlaylist } from "../contexts/PlaylistContext";

type Song = { id: string; name: string; uri: string; };

const HomeScreen = () => {
  const navigation = useNavigation<NavigationProp<any>>();
  const { songs, playSong } = usePlaylist();

  const recentSongs = songs.slice(0, 6);

  const handlePlaySong = (song: Song, songList: Song[] = songs) => {
    playSong(song, songList);
    navigation.navigate("PlayMusic");
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Text style={styles.greeting}>Good Evening</Text>
          <View style={styles.headerIcons}>
            <TouchableOpacity style={styles.iconButton}>
              <Text style={styles.icon}>🔔</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Text style={styles.icon}>⚙️</Text>
            </TouchableOpacity>
          </View>
        </View>

        {recentSongs.length > 0 && (
          <View style={styles.section}>
            <View style={styles.recentGrid}>
              {recentSongs.map((song) => (
                <TouchableOpacity
                  key={song.id}
                  style={styles.recentItem}
                  onPress={() => handlePlaySong(song, recentSongs)}
                >
                  <View style={styles.recentCover}>
                    <Text style={styles.recentCoverIcon}>🎵</Text>
                  </View>
                  <Text style={styles.recentTitle} numberOfLines={2}>
                    {song.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Made For You</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <TouchableOpacity 
              style={styles.card}
              onPress={() => navigation.navigate('Playlist')}
            >
              <View style={styles.cardCover}>
                <Text style={styles.cardCoverText}>📚</Text>
              </View>
              <Text style={styles.cardTitle}>Your Library</Text>
              <Text style={styles.cardSubtitle}>{songs.length} songs</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.card}
              onPress={() => navigation.navigate('Upload')}
            >
              <View style={[styles.cardCover, { backgroundColor: '#1DB954' }]}>
                <Text style={styles.cardCoverText}>➕</Text>
              </View>
              <Text style={styles.cardTitle}>Add Music</Text>
              <Text style={styles.cardSubtitle}>Upload new songs</Text>
            </TouchableOpacity>

            {songs.length > 0 && (
              <TouchableOpacity 
                style={styles.card}
                onPress={() => handlePlaySong(songs[0], songs)}
              >
                <View style={[styles.cardCover, { backgroundColor: '#E13300' }]}>
                  <Text style={styles.cardCoverText}>🔥</Text>
                </View>
                <Text style={styles.cardTitle}>Daily Mix</Text>
                <Text style={styles.cardSubtitle}>Your top picks</Text>
              </TouchableOpacity>
            )}
          </ScrollView>
        </View>

        {songs.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Jump Back In</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {songs.slice(0, 5).map((song) => (
                <TouchableOpacity
                  key={song.id}
                  style={styles.albumCard}
                  onPress={() => handlePlaySong(song, songs.slice(0,5))}
                >
                  <View style={styles.albumCover}>
                    <Text style={styles.albumCoverIcon}>🎵</Text>
                  </View>
                  <Text style={styles.albumTitle} numberOfLines={2}>
                    {song.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        {songs.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🎵</Text>
            <Text style={styles.emptyTitle}>Start Your Music Journey</Text>
            <Text style={styles.emptySubtitle}>
              Upload your favorite songs and create your playlist
            </Text>
            <TouchableOpacity 
              style={styles.emptyButton}
              onPress={() => navigation.navigate('Upload')}
            >
              <Text style={styles.emptyButtonText}>Upload Music</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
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
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingVertical: 16,
      marginBottom: 8,
    },
    greeting: {
      fontSize: 24,
      fontWeight: "bold",
      color: "#fff",
    },
    headerIcons: {
      flexDirection: "row",
      gap: 12,
    },
    iconButton: {
      width: 36,
      height: 36,
      justifyContent: "center",
      alignItems: "center",
    },
    icon: {
      fontSize: 20,
    },
    section: {
      marginTop: 20,
      paddingHorizontal: 16,
    },
    sectionTitle: {
      fontSize: 22,
      fontWeight: "bold",
      color: "#fff",
      marginBottom: 16,
    },
    recentGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      marginHorizontal: -4,
    },
    recentItem: {
      width: "50%",
      padding: 4,
      flexDirection: 'row'
    },
    recentInner: {
        backgroundColor: "#282828",
        borderRadius: 4,
        flexDirection: "row",
        alignItems: "center",
        overflow: "hidden",
        flex: 1,
    },
    recentCover: {
      width: 60,
      height: 60,
      backgroundColor: "#404040",
      justifyContent: "center",
      alignItems: "center",
    },
    recentCoverIcon: {
      fontSize: 24,
    },
    recentTitle: {
      flex: 1,
      color: "#fff",
      fontSize: 13,
      fontWeight: "600",
      paddingHorizontal: 10,
    },
    card: {
      width: 150,
      marginRight: 12,
    },
    cardCover: {
      width: 150,
      height: 150,
      backgroundColor: "#282828",
      borderRadius: 8,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 8,
    },
    cardCoverText: {
      fontSize: 48,
    },
    cardTitle: {
      color: "#fff",
      fontSize: 14,
      fontWeight: "600",
      marginBottom: 4,
    },
    cardSubtitle: {
      color: "#b3b3b3",
      fontSize: 12,
    },
    albumCard: {
      width: 140,
      marginRight: 12,
    },
    albumCover: {
      width: 140,
      height: 140,
      backgroundColor: "#282828",
      borderRadius: 8,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 8,
    },
    albumCoverIcon: {
      fontSize: 40,
    },
    albumTitle: {
      color: "#fff",
      fontSize: 13,
      fontWeight: "500",
    },
    emptyState: {
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: 60,
      paddingHorizontal: 32,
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

export default HomeScreen;