// src/screens/PlayMusicScreen.tsx
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { usePlaylist } from "../contexts/PlaylistContext";
import Slider from "@react-native-community/slider";

const { width, height } = Dimensions.get('window');
const COVER_SIZE = Math.min(width - 64, height * 0.4);

const PlayMusicScreen = () => {
  const navigation = useNavigation();
  const { 
    songs, 
    activeSong, 
    isPlaying,
    position,
    duration,
    isLooping,
    isShuffling,
    togglePlayPause,
    playNext,
    playPrevious,
    toggleLoop,
    toggleShuffle,
    seek 
  } = usePlaylist();

  const handleSliderChange = async (value: number) => {
    if (duration > 0) {
      const newPosition = value * duration;
      await seek(newPosition);
    }
  };

  const formatTime = (millis: number) => {
    const totalSeconds = Math.floor(millis / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  if (!activeSong) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backButton}>⌄</Text>
            </TouchableOpacity>
        </View>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={styles.errorText}>No song is playing</Text>
        </View>
      </SafeAreaView>
    );
  }

  const hasMultipleSongs = songs.length > 1;

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>⌄</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerSubtitle}>PLAYING FROM YOUR LIBRARY</Text>
          <Text style={styles.headerTitle}>My Playlist</Text>
        </View>
        <TouchableOpacity>
          <Text style={styles.moreButton}>⋮</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.coverContainer}>
        <View style={styles.cover}>
          <Text style={styles.coverIcon}>🎵</Text>
        </View>
      </View>

      <View style={styles.songInfo}>
        <View style={styles.songTitleContainer}>
          <Text style={styles.songTitle} numberOfLines={1}>{activeSong.name}</Text>
          <TouchableOpacity>
            <Text style={styles.heartIcon}>🤍</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.artistName}>Unknown Artist</Text>
      </View>

      <View style={styles.progressContainer}>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={1}
          value={duration > 0 ? position / duration : 0}
          onSlidingComplete={handleSliderChange}
          minimumTrackTintColor="#1DB954"
          maximumTrackTintColor="#404040"
          thumbTintColor="#fff"
        />
        <View style={styles.timeContainer}>
          <Text style={styles.timeText}>{formatTime(position)}</Text>
          <Text style={styles.timeText}>{formatTime(duration)}</Text>
        </View>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity onPress={toggleShuffle}>
          <Text style={[styles.controlIcon, isShuffling && styles.activeIcon]}>🔀</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={playPrevious}
          disabled={!hasMultipleSongs}
          style={!hasMultipleSongs && styles.disabledButton}
        >
          <Text style={styles.controlIcon}>⏮</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.playButton} 
          onPress={togglePlayPause}
        >
          <Text style={styles.playIcon}>{isPlaying ? "⏸" : "▶"}</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={playNext}
          disabled={!hasMultipleSongs}
          style={!hasMultipleSongs && styles.disabledButton}
        >
          <Text style={styles.controlIcon}>⏭</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={toggleLoop}>
          <Text style={[styles.controlIcon, isLooping && styles.activeIcon]}>🔁</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bottomActions}>
        <TouchableOpacity style={styles.bottomButton}>
          <Text style={styles.bottomIcon}>📱</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.bottomButton}>
          <Text style={styles.bottomIcon}>📤</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#121212",
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  backButton: {
    fontSize: 32,
    color: "#fff",
    fontWeight: "300",
  },
  headerCenter: {
    flex: 1,
    alignItems: "center",
    marginHorizontal: 16,
  },
  headerSubtitle: {
    fontSize: 11,
    color: "#b3b3b3",
    fontWeight: "700",
    letterSpacing: 1,
  },
  headerTitle: {
    fontSize: 13,
    color: "#fff",
    fontWeight: "600",
    marginTop: 2,
  },
  moreButton: {
    fontSize: 24,
    color: "#fff",
  },
  coverContainer: {
    alignItems: "center",
    marginVertical: 16,
  },
  cover: {
    width: COVER_SIZE,
    height: COVER_SIZE,
    backgroundColor: "#282828",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.44,
    shadowRadius: 10.32,
    elevation: 16,
  },
  coverIcon: {
    fontSize: 100,
  },
  songInfo: {
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  songTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  songTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    flex: 1,
  },
  heartIcon: {
    fontSize: 28,
    marginLeft: 16,
  },
  artistName: {
    fontSize: 16,
    color: "#b3b3b3",
  },
  progressContainer: {
    marginVertical: 8,
  },
  slider: {
    width: "100%",
    height: 40,
  },
  timeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 4,
  },
  timeText: {
    fontSize: 12,
    color: "#b3b3b3",
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 16,
    paddingHorizontal: 8,
  },
  controlIcon: {
    fontSize: 28,
    color: "#b3b3b3",
  },
  activeIcon: {
    color: "#1DB954",
  },
  disabledButton: {
    opacity: 0.3,
  },
  playButton: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  playIcon: {
    fontSize: 30,
    color: "#000",
  },
  bottomActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  bottomButton: {
    padding: 8,
  },
  bottomIcon: {
    fontSize: 24,
    color: "#b3b3b3",
  },
  errorText: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
  },
});

export default PlayMusicScreen;