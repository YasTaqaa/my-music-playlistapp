// src/contexts/PlaylistContext.tsx
import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { Audio } from "expo-av";
import 'react-native-get-random-values'; // Tambahkan ini di paling atas
import { v4 as uuidv4 } from 'uuid';

type Song = {
  id: string;
  name: string;
  uri: string;
};

type PlaylistContextType = {
  songs: Song[];
  addSong: (name: string, uri: string) => void;
  removeSong: (id: string) => void;
  
  // State pemutar global
  activeSong: Song | null;
  isPlaying: boolean;
  position: number;
  duration: number;
  isLooping: boolean;
  isShuffling: boolean;
  sound: Audio.Sound | null;

  // Fungsi kontrol
  playSong: (song: Song, songList?: Song[]) => Promise<void>;
  togglePlayPause: () => Promise<void>;
  seek: (position: number) => Promise<void>;
  playNext: () => Promise<void>;
  playPrevious: () => Promise<void>;
  toggleLoop: () => Promise<void>;
  toggleShuffle: () => Promise<void>;
};

const PlaylistContext = createContext<PlaylistContextType | undefined>(undefined);

export const PlaylistProvider = ({ children }: { children: ReactNode }) => {
  const [songs, setSongs] = useState<Song[]>([]);
  const [activeSong, setActiveSong] = useState<Song | null>(null);
  
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(1);
  const [isLooping, setIsLooping] = useState(false);

  const [isShuffling, setIsShuffling] = useState(false);
  const [playbackQueue, setPlaybackQueue] = useState<Song[]>([]);
  const [shuffledQueue, setShuffledQueue] = useState<Song[]>([]);

  const unloadSound = async () => {
    if (sound) {
      await sound.unloadAsync();
      setSound(null);
    }
  };

  useEffect(() => {
    return () => {
      unloadSound();
    };
  }, []);

  const onPlaybackStatusUpdate = (status: any) => {
    if (!status.isLoaded) {
      if (status.error) {
        console.error(`Playback Error: ${status.error}`);
      }
      return;
    }
    
    setPosition(status.positionMillis || 0);
    setDuration(status.durationMillis || 1);
    setIsPlaying(status.isPlaying || false);
    setIsLooping(status.isLooping || false);

    if (status.didJustFinish && !status.isLooping) {
      playNext();
    }
  };
  
  const playSong = async (song: Song, songList: Song[] = songs) => {
    try {
      if (sound) {
        await unloadSound();
      }

      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
        allowsRecordingIOS: false,
        shouldDuckAndroid: true,
        playThroughEarpieceAndroid: false,
      });

      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: song.uri },
        { shouldPlay: true },
        onPlaybackStatusUpdate
      );

      setSound(newSound);
      setActiveSong(song);
      setPlaybackQueue(songList);
      if (isShuffling) {
        generateShuffledQueue(song, songList);
      }
    } catch (error) {
      console.error("Error playing song:", song.uri, error);
    }
  };
  
  const togglePlayPause = async () => {
    if (!sound) return;
    try {
      const status = await sound.getStatusAsync();
      if (status.isLoaded) {
        if (status.isPlaying) await sound.pauseAsync();
        else await sound.playAsync();
      }
    } catch (error) {
        console.error("Error toggling play/pause", error);
    }
  };

  const seek = async (newPosition: number) => {
    if (!sound) return;
    try {
        await sound.setPositionAsync(Math.min(newPosition, duration));
    } catch (error) {
        console.error("Error seeking audio", error);
    }
  };
  
  const toggleLoop = async () => {
    if (!sound) return;
    const newLoopingStatus = !isLooping;
    await sound.setIsLoopingAsync(newLoopingStatus);
  };
  
  const generateShuffledQueue = (currentSong: Song, songList: Song[]) => {
      const remainingSongs = songList.filter(s => s.id !== currentSong.id);
      for (let i = remainingSongs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [remainingSongs[i], remainingSongs[j]] = [remainingSongs[j], remainingSongs[i]];
      }
      setShuffledQueue([currentSong, ...remainingSongs]);
  };

  const toggleShuffle = async () => {
    const newShuffleStatus = !isShuffling;
    setIsShuffling(newShuffleStatus);
    if (newShuffleStatus && activeSong) {
      generateShuffledQueue(activeSong, playbackQueue);
    }
  };
  
  const findCurrentIndexInQueue = () => {
    const queue = isShuffling ? shuffledQueue : playbackQueue;
    if (!activeSong) return -1;
    return queue.findIndex(s => s.id === activeSong.id);
  };

  const playNext = async () => {
    const queue = isShuffling ? shuffledQueue : playbackQueue;
    if (queue.length === 0) return;
    
    const currentIndex = findCurrentIndexInQueue();
    const nextIndex = (currentIndex + 1) % queue.length;
    const nextSong = queue[nextIndex];

    if (nextSong) {
      await playSong(nextSong, playbackQueue);
    }
  };

  const playPrevious = async () => {
    if (!activeSong || !sound) return;

    if (position > 3000) {
      await seek(0);
      return;
    }
    
    const queue = isShuffling ? shuffledQueue : playbackQueue;
    if (queue.length === 0) return;

    const currentIndex = findCurrentIndexInQueue();
    const prevIndex = (currentIndex - 1 + queue.length) % queue.length;
    const prevSong = queue[prevIndex];
    if (prevSong) {
      await playSong(prevSong, playbackQueue);
    }
  };

  const addSong = (name: string, uri: string) => {
    const newSong: Song = {
      id: uuidv4(),
      name,
      uri,
    };
    setSongs((prev) => [...prev, newSong]);
  };

  const removeSong = (id: string) => {
    if (activeSong?.id === id) {
      playNext();
    }
    setSongs((prev) => prev.filter((song) => song.id !== id));
  };

  return (
    <PlaylistContext.Provider
      value={{
        songs, addSong, removeSong, activeSong, isPlaying, position,
        duration, isLooping, isShuffling, sound, playSong, togglePlayPause,
        seek, playNext, playPrevious, toggleLoop, toggleShuffle,
      }}
    >
      {children}
    </PlaylistContext.Provider>
  );
};

export const usePlaylist = () => {
  const context = useContext(PlaylistContext);
  if (!context) {
    throw new Error("usePlaylist must be used within a PlaylistProvider");
  }
  return context;
};