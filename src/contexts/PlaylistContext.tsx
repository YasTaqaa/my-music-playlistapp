// src/contexts/PlaylistContext.tsx
import React, { createContext, useContext, useState, ReactNode } from "react";

type Song = {
  id: string;
  name: string;
  uri: string;
};

type PlaylistContextType = {
  songs: Song[];
  addSong: (name: string, uri: string) => void;
  removeSong: (id: string) => void;
  currentIndex: number;
  setCurrentIndex: (index: number) => void;
  getNextSong: () => Song | null;
  getPreviousSong: () => Song | null;
};

const PlaylistContext = createContext<PlaylistContextType | undefined>(undefined);

export const PlaylistProvider = ({ children }: { children: ReactNode }) => {
  const [songs, setSongs] = useState<Song[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const addSong = (name: string, uri: string) => {
    const newSong: Song = {
      id: Date.now().toString(),
      name,
      uri,
    };
    setSongs((prev) => [...prev, newSong]);
  };

  const removeSong = (id: string) => {
    setSongs((prev) => prev.filter((song) => song.id !== id));
  };

  const getNextSong = (): Song | null => {
    if (songs.length === 0) return null;
    const nextIndex = (currentIndex + 1) % songs.length;
    setCurrentIndex(nextIndex);
    return songs[nextIndex];
  };

  const getPreviousSong = (): Song | null => {
    if (songs.length === 0) return null;
    const prevIndex = currentIndex === 0 ? songs.length - 1 : currentIndex - 1;
    setCurrentIndex(prevIndex);
    return songs[prevIndex];
  };

  return (
    <PlaylistContext.Provider
      value={{
        songs,
        addSong,
        removeSong,
        currentIndex,
        setCurrentIndex,
        getNextSong,
        getPreviousSong,
      }}
    >
      {children}
    </PlaylistContext.Provider>
  );
};

export const usePlaylist = () => {
  const context = useContext(PlaylistContext);
  if (!context) {
    throw new Error("usePlaylist must be used within PlaylistProvider");
  }
  return context;
};