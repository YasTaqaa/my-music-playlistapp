// src/screens/PlayMusicScreen.tsx
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Audio } from "expo-av";
import { useRoute, RouteProp, useNavigation } from "@react-navigation/native";
import { usePlaylist } from "../contexts/PlaylistContext";
import ProgressBar from "../components/ProgressBar";

type Song = {
  id: string;
  name: string;
  uri: string;
};

type RouteParams = {
  song: Song;
};

const PlayMusicScreen = () => {
  const route = useRoute<RouteProp<Record<string, RouteParams>, string>>();
  const navigation = useNavigation();
  const { getNextSong, getPreviousSong, songs, currentIndex } = usePlaylist();
  const { song } = route.params || {};

  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(1);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    const loadSound = async () => {
      if (!song) return;
      try {
        // Set audio mode untuk memastikan audio bisa dimainkan
        try {
          await Audio.setAudioModeAsync({
            playsInSilentModeIOS: true,
            allowsRecordingIOS: false,
            shouldDuckAndroid: false,
            playThroughEarpieceAndroid: false,
          });
        } catch (audioModeError) {
          console.log('Audio mode error:', audioModeError);
        }

        const { sound: newSound } = await Audio.Sound.createAsync(
          { uri: song.uri },
          { shouldPlay: true, isLooping: false, volume: 1.0 }
        );
        setSound(newSound);
        setIsPlaying(true);

        // Set callback untuk update status
        newSound.setOnPlaybackStatusUpdate((status) => {
          if (status.isLoaded) {
            setPosition(status.positionMillis || 0);
            setDuration(status.durationMillis || 1);
            setIsPlaying(status.isPlaying || false);
          }
        });

        // Interval backup jika callback tidak bekerja
        interval = setInterval(async () => {
          const status = await newSound.getStatusAsync();
          if (status.isLoaded) {
            setPosition(status.positionMillis || 0);
            setDuration(status.durationMillis || 1);
            setIsPlaying(status.isPlaying || false);
          }
        }, 1000);
      } catch (err) {
        console.error("Error loading song:", err);
      }
    };

    loadSound();

    return () => {
      if (interval) clearInterval(interval);
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, [song]);

  const togglePlayPause = async () => {
    if (!sound) return;
    
    try {
      const status = await sound.getStatusAsync();
      if (!status.isLoaded) return;

      if (status.isPlaying) {
        await sound.pauseAsync();
        setIsPlaying(false);
        console.log('Audio paused');
      } else {
        await sound.playAsync();
        setIsPlaying(true);
        console.log('Audio playing');
      }
    } catch (error) {
      console.error('Error toggling play/pause:', error);
    }
  };

  const handleNext = async () => {
    try {
      if (sound) {
        await sound.stopAsync();
        await sound.unloadAsync();
      }
      
      const nextSong = getNextSong();
      if (nextSong) {
        // @ts-ignore
        navigation.replace('PlayMusic', { song: nextSong });
      }
    } catch (error) {
      console.error('Error switching to next song:', error);
    }
  };

  const handlePrevious = async () => {
    try {
      if (sound) {
        await sound.stopAsync();
        await sound.unloadAsync();
      }
      
      const prevSong = getPreviousSong();
      if (prevSong) {
        // @ts-ignore
        navigation.replace('PlayMusic', { song: prevSong });
      }
    } catch (error) {
      console.error('Error switching to previous song:', error);
    }
  };

  if (!song) {
    return (
      <View style={styles.container}>
        <Text>No song selected</Text>
      </View>
    );
  }

  const hasMultipleSongs = songs.length > 1;

  return (
    <View style={styles.container}>
      {/* Cover - menggunakan placeholder atau default cover */}
      <View style={styles.coverPlaceholder}>
        <Text style={styles.coverText}>🎵</Text>
      </View>
      <Text style={styles.songName}>{song.name}</Text>
      <Text style={styles.songInfo}>
        Song {currentIndex + 1} of {songs.length}
      </Text>

      {/* Progress Bar */}
      <ProgressBar progress={position / duration} />
      <Text style={styles.timeText}>
        {Math.floor(position / 1000)}s / {Math.floor(duration / 1000)}s
      </Text>

      {/* Controls */}
      <View style={styles.controls}>
        <TouchableOpacity 
          style={[styles.controlButton, !hasMultipleSongs && styles.disabledButton]} 
          onPress={handlePrevious}
          disabled={!hasMultipleSongs}
        >
          <Text style={styles.controlText}>⏮</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.controlButton, styles.playButton]} 
          onPress={togglePlayPause}
        >
          <Text style={styles.controlText}>{isPlaying ? "⏸" : "▶"}</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.controlButton, !hasMultipleSongs && styles.disabledButton]} 
          onPress={handleNext}
          disabled={!hasMultipleSongs}
        >
          <Text style={styles.controlText}>⏭</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center", 
    backgroundColor: "#fff",
    padding: 20,
  },
  coverPlaceholder: {
    width: 300,
    height: 300,
    borderRadius: 12,
    marginBottom: 20,
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
  },
  coverText: {
    fontSize: 80,
    color: "#999",
  },
  songName: { 
    fontSize: 20, 
    fontWeight: "bold", 
    marginBottom: 8,
    textAlign: "center",
  },
  songInfo: {
    fontSize: 14,
    color: "#666",
    marginBottom: 20,
  },
  timeText: {
    fontSize: 14,
    color: "#666",
    marginTop: 8,
  },
  controls: { 
    flexDirection: "row", 
    justifyContent: "space-around", 
    width: "80%", 
    marginTop: 30,
    alignItems: "center",
  },
  controlButton: { 
    padding: 20,
    borderRadius: 50,
    backgroundColor: '#f5f5f5',
  },
  playButton: {
    backgroundColor: '#1DB954',
    width: 80,
    height: 80,
    justifyContent: "center",
    alignItems: "center",
  },
  disabledButton: {
    opacity: 0.3,
  },
  controlText: { 
    fontSize: 30,
  },
});

export default PlayMusicScreen;