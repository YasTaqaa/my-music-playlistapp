// App.tsx
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { PlaylistProvider } from "./src/contexts/PlaylistContext";
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Screens
import HomeScreen from "./src/screens/HomeScreen";
import PlaylistScreen from "./src/screens/PlaylistScreen";
import UploadScreen from "./src/screens/UploadScreen";
import PlayMusicScreen from "./src/screens/PlayMusicScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Playlist" component={PlaylistScreen} />
      <Tab.Screen name="Upload" component={UploadScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <PlaylistProvider>
        <NavigationContainer>
          <Stack.Navigator>
            {/* Tabs utama */}
            <Stack.Screen
              name="MainTabs"
              component={TabNavigator}
              options={{ headerShown: false }}
            />
            {/* Halaman PlayMusic di luar tabs */}
            <Stack.Screen
              name="PlayMusic"
              component={PlayMusicScreen}
              options={{ title: "Now Playing" }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </PlaylistProvider>
    </SafeAreaProvider>
  );
}