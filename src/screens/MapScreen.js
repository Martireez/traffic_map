import React, { useState } from 'react';
import { View, StyleSheet, Button, Text, ActivityIndicator } from 'react-native';
import MapView from 'react-native-maps';
import { trafficMarkers, getMarkerColor } from '../data/trafficData';
import TrafficMarker from '../components/TrafficMarker';

function MapScreen() {
  var [markers, setMarkers] = useState(trafficMarkers);
  var [loading, setLoading] = useState(false);

  function handleRefresh() {
    setLoading(true);
    
    // Имитация запроса к API (в реальности здесь был бы fetch)
    setTimeout(function() {
      // Случайное обновление данных для демонстрации
      var updated = [];
      for (var i = 0; i < markers.length; i++) {
        var m = markers[i];
        // Случайно меняем уровень загруженности
        var levels = ['free', 'medium', 'heavy'];
        var randomLevel = levels[Math.floor(Math.random() * levels.length)];
        
        updated.push({
          id: m.id,
          coordinate: m.coordinate,
          title: m.title,
          description: getDescription(randomLevel),
          level: randomLevel,
          speed: getSpeed(randomLevel)
        });
      }
      
      setMarkers(updated);
      setLoading(false);
    }, 1500);
  }

  function getDescription(level) {
    if (level === 'free') return 'Свободно';
    if (level === 'medium') return 'Средняя загрузка';
    return 'Пробка!';
  }

  function getSpeed(level) {
    if (level === 'free') return Math.floor(Math.random() * 20 + 50);
    if (level === 'medium') return Math.floor(Math.random() * 20 + 25);
    return Math.floor(Math.random() * 10 + 5);
  }

  // Начальная позиция карты (Москва)
  var initialRegion = {
    latitude: 55.755826,
    longitude: 37.617300,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Карта дорожной обстановки</Text>
      
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.dot, { backgroundColor: '#4caf50' }]} />
          <Text>Свободно</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.dot, { backgroundColor: '#ffeb3b' }]} />
          <Text>Средняя</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.dot, { backgroundColor: '#f44336' }]} />
          <Text>Пробка</Text>
        </View>
      </View>
      
      <MapView
        style={styles.map}
        initialRegion={initialRegion}
        showsUserLocation={true}
        showsTraffic={true}
      >
        {markers.map(function(marker) {
          return <TrafficMarker key={marker.id} marker={marker} />;
        })}
      </MapView>
      
      <View style={styles.buttonContainer}>
        <Button 
          title="Обновить данные" 
          onPress={handleRefresh}
          disabled={loading}
        />
      </View>
      
      {loading && (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color="#2196f3" />
          <Text style={styles.loadingText}>Загрузка данных...</Text>
        </View>
      )}
    </View>
  );
}

var styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 15,
    backgroundColor: '#f5f5f5'
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd'
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6
  },
  map: {
    flex: 1
  },
  buttonContainer: {
    padding: 15,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#ddd'
  },
  loading: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginLeft: -75,
    marginTop: -40,
    backgroundColor: 'rgba(255,255,255,0.9)',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center'
  },
  loadingText: {
    marginTop: 10,
    color: '#666'
  }
});

export default MapScreen;