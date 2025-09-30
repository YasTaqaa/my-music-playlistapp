// src/screens/UploadScreen.tsx
import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as DocumentPicker from "expo-document-picker";
import { usePlaylist } from "../contexts/PlaylistContext";
import { useNavigation } from "@react-navigation/native";

const UploadScreen = () => {
  const { addSong, songs } = usePlaylist();
  const navigation = useNavigation();
  const [recentUploads, setRecentUploads] = useState<string[]>([]);

  const pickSong = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "audio/*",
        multiple: false,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const file = result.assets[0];
        addSong(file.name, file.uri);
        setRecentUploads(prev => [file.name, ...prev.slice(0, 4)]);
        
        Alert.alert(
          "Success! 🎉",
          `"${file.name}" has been added to your library`,
          [
            { text: "Add More", style: "cancel" },
            { 
              text: "View Library", 
              onPress: () => navigation.navigate('Playlist' as never)
            }
          ]
        );
      }
    } catch (error) {
      console.error("Error picking song:", error);
      Alert.alert("Error", "Failed to upload song. Please try again.");
    }
  };

  const pickMultipleSongs = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "audio/*",
        multiple: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const uploadedNames: string[] = [];
        result.assets.forEach(file => {
          addSong(file.name, file.uri);
          uploadedNames.push(file.name);
        });
        
        setRecentUploads(prev => [...uploadedNames, ...prev].slice(0, 5));
        
        Alert.alert(
          "Success! 🎉",
          `${result.assets.length} songs added to your library`,
          [
            { text: "Add More", style: "cancel" },
            { 
              text: "View Library", 
              onPress: () => navigation.navigate('Playlist' as never)
            }
          ]
        );
      }
    } catch (error) {
      console.error("Error picking songs:", error);
      Alert.alert("Error", "Failed to upload songs. Please try again.");
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Add Music</Text>
        </View>

        {/* Stats Card */}
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{songs.length}</Text>
            <Text style={styles.statLabel}>Total Songs</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{recentUploads.length}</Text>
            <Text style={styles.statLabel}>Recent Uploads</Text>
          </View>
        </View>

        {/* Upload Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Upload Options</Text>
          
          <TouchableOpacity 
            style={[styles.uploadCard, styles.primaryCard]} 
            onPress={pickSong}
            activeOpacity={0.8}
          >
            <View style={styles.uploadIconContainer}>
              <Text style={styles.uploadIcon}>🎵</Text>
            </View>
            <View style={styles.uploadInfo}>
              <Text style={styles.uploadTitle}>Upload Single Track</Text>
              <Text style={styles.uploadSubtitle}>Add one song at a time</Text>
            </View>
            <Text style={styles.arrow}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.uploadCard} 
            onPress={pickMultipleSongs}
            activeOpacity={0.8}
          >
            <View style={styles.uploadIconContainer}>
              <Text style={styles.uploadIcon}>📚</Text>
            </View>
            <View style={styles.uploadInfo}>
              <Text style={styles.uploadTitle}>Upload Multiple</Text>
              <Text style={styles.uploadSubtitle}>Add multiple songs at once</Text>
            </View>
            <Text style={styles.arrow}>→</Text>
          </TouchableOpacity>
        </View>

        {/* Supported Formats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Supported Formats</Text>
          <View style={styles.formatContainer}>
            {['MP3', 'M4A', 'WAV', 'FLAC', 'AAC'].map((format) => (
              <View key={format} style={styles.formatBadge}>
                <Text style={styles.formatText}>{format}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Recent Uploads */}
        {recentUploads.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Recent Uploads</Text>
            {recentUploads.map((name, index) => (
              <View key={index} style={styles.recentItem}>
                <Text style={styles.recentIcon}>✓</Text>
                <Text style={styles.recentText} numberOfLines={1}>{name}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Tips Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tips</Text>
          <View style={styles.tipCard}>
            <Text style={styles.tipIcon}>💡</Text>
            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>Get the best quality</Text>
              <Text style={styles.tipText}>
                For better audio quality, upload lossless formats like FLAC or WAV
              </Text>
            </View>
          </View>

          <View style={styles.tipCard}>
            <Text style={styles.tipIcon}>📱</Text>
            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>Access anywhere</Text>
              <Text style={styles.tipText}>
                Your uploaded songs are available across all your devices
              </Text>
            </View>
          </View>
        </View>

        {/* CTA Button */}
        {songs.length > 0 && (
          <TouchableOpacity 
            style={styles.ctaButton}
            onPress={() => navigation.navigate('Playlist' as never)}
          >
            <Text style={styles.ctaButtonText}>View My Library →</Text>
          </TouchableOpacity>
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
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
  },
  statsCard: {
    flexDirection: "row",
    backgroundColor: "#1DB954",
    marginHorizontal: 16,
    marginVertical: 16,
    padding: 20,
    borderRadius: 12,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statNumber: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
  },
  statLabel: {
    fontSize: 14,
    color: "#fff",
    marginTop: 4,
    opacity: 0.9,
  },
  statDivider: {
    width: 1,
    backgroundColor: "#fff",
    opacity: 0.3,
    marginHorizontal: 20,
  },
  section: {
    marginTop: 20,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 16,
  },
  uploadCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#282828",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  primaryCard: {
    backgroundColor: "#1e3a2e",
    borderWidth: 1,
    borderColor: "#1DB954",
  },
  uploadIconContainer: {
    width: 56,
    height: 56,
    backgroundColor: "#404040",
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  uploadIcon: {
    fontSize: 28,
  },
  uploadInfo: {
    flex: 1,
  },
  uploadTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 4,
  },
  uploadSubtitle: {
    fontSize: 13,
    color: "#b3b3b3",
  },
  arrow: {
    fontSize: 24,
    color: "#b3b3b3",
  },
  formatContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  formatBadge: {
    backgroundColor: "#282828",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  formatText: {
    color: "#1DB954",
    fontWeight: "600",
    fontSize: 13,
  },
  recentItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#282828",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  recentIcon: {
    fontSize: 18,
    marginRight: 12,
    color: "#1DB954",
  },
  recentText: {
    flex: 1,
    color: "#fff",
    fontSize: 14,
  },
  tipCard: {
    flexDirection: "row",
    backgroundColor: "#282828",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  tipIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 4,
  },
  tipText: {
    fontSize: 13,
    color: "#b3b3b3",
    lineHeight: 18,
  },
  ctaButton: {
    backgroundColor: "#1DB954",
    marginHorizontal: 16,
    marginTop: 24,
    padding: 16,
    borderRadius: 24,
    alignItems: "center",
  },
  ctaButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default UploadScreen;