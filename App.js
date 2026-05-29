import React from 'react';
import { StatusBar } from 'expo-status-bar';
import MapScreen from './src/screens/MapScreen';

export default function App() {
  return (
    <View style={{ flex: 1 }}>
      <StatusBar style="auto" />
      <MapScreen />
    </View>
  );
}