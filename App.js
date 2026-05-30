import React from 'react';
import { View, StatusBar } from 'react-native';
import MapScreen from './src/screens/MapScreen';

export default function App() {
  return (
    <View style={{ flex: 1 }}>
      <StatusBar style="auto" />
      <MapScreen />
    </View>
  );
}