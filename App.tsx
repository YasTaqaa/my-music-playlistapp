// App.tsx
import React from "react";
import { Text } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { PlaylistProvider } from "./src/contexts/PlaylistContext";
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

// Screens
import HomeScreen from "./src/screens/HomeScreen";
import PlaylistScreen from "./src/screens/PlaylistScreen";
import UploadScreen from "./src/screens/UploadScreen";
import PlayMusicScreen from "./src/screens/PlayMusicScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function TabNavigator() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator 
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#000',
          borderTopColor: '#282828',
          borderTopWidth: 1,
          height: 60 + insets.bottom, 
          paddingBottom: insets.bottom, 
          paddingTop: 5,
        },
        tabBarActiveTintColor: '#1DB954',
        tabBarInactiveTintColor: '#b3b3b3',
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginTop: -3,
        },
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, focused }: { color: string; focused: boolean }) => (
            <Text style={{ fontSize: 24 }}>{focused ? '🏠' : '🏚️'}</Text>
          ),
        }}
      />
      <Tab.Screen 
        name="Playlist" 
        component={PlaylistScreen}
        options={{
          tabBarLabel: 'Library',
          tabBarIcon: ({ color, focused }: { color: string; focused: boolean }) => (
            <Text style={{ fontSize: 24 }}>{focused ? '📚' : '📖'}</Text>
          ),
        }}
      />
      <Tab.Screen 
        name="Upload" 
        component={UploadScreen}
        options={{
          tabBarIcon: ({ color, focused }: { color: string; focused: boolean }) => (
            <Text style={{ fontSize: 24 }}>{focused ? '➕' : '＋'}</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <PlaylistProvider>
        <NavigationContainer>
          <Stack.Navigator>
            <Stack.Screen
              name="MainTabs"
              component={TabNavigator}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="PlayMusic"
              component={PlayMusicScreen}
              options={{ 
                headerShown: false,
                presentation: 'modal',
                animation: 'slide_from_bottom',
              }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </PlaylistProvider>
    </SafeAreaProvider>
  );
}