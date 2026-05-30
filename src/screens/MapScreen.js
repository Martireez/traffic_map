import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Button, Text, ActivityIndicator, Alert, TouchableOpacity } from 'react-native';
import MapView, { Marker, Callout } from 'react-native-maps';
import { fetchTrafficData, getMarkerColor } from '../data/trafficData';

function MapScreen() {
  var [markers, setMarkers] = useState([]);
  var [loading, setLoading] = useState(true);
  var [selectedMarker, setSelectedMarker] = useState(null);

  useEffect(function() {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    try {
      var data = await fetchTrafficData();
      console.log('Загружено маркеров:', data.length);
      setMarkers(data);
    } catch (err) {
      console.log('Ошибка:', err);
      Alert.alert('Ошибка', 'Не удалось загрузить данные');
    } finally {
      setLoading(false);
    }
  }

  function handleMarkerPress(marker) {
    console.log('Нажат маркер:', marker.title);
    setSelectedMarker(marker);
  }

  var initialRegion = {
    latitude: 55.7558,
    longitude: 37.6173,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2196f3" />
        <Text style={{marginTop: 10}}>Загрузка данных...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Карта загруженности дорог (Москва)</Text>
      
      <MapView
        style={styles.map}
        initialRegion={initialRegion}
        showsUserLocation={false}
        showsTraffic={true}
      >
        {markers && markers.map(function(marker) {
          var color = getMarkerColor(marker.level);
          
          return (
            <Marker
              key={marker.id}
              coordinate={marker.coordinate}
              title={marker.title}
              description={marker.description}
              pinColor={color}
              onPress={function() { handleMarkerPress(marker); }}
            >
              {/* Кружок маркера */}
              <View style={[styles.markerCircle, { backgroundColor: color }]}>
                <View style={styles.markerDot} />
              </View>
              
              {/* Всплывающее окно */}
              <Callout tooltip={true} onPress={function() { handleMarkerPress(marker); }}>
                <View style={styles.calloutContainer}>
                  <Text style={styles.calloutTitle}>{marker.title}</Text>
                  <Text style={styles.calloutText}>{marker.description}</Text>
                  <Text style={styles.calloutSpeed}>🚗 {marker.speed} км/ч</Text>
                  {marker.freeFlowSpeed && (
                    <Text style={styles.calloutFreeFlow}>
                      Свободно: {marker.freeFlowSpeed} км/ч
                    </Text>
                  )}
                </View>
              </Callout>
            </Marker>
          );
        })}
      </MapView>
      
      {/* Информация о выбранном маркере (внизу экрана) */}
      {selectedMarker && (
        <View style={styles.infoPanel}>
          <Text style={styles.infoTitle}>{selectedMarker.title}</Text>
          <Text style={styles.infoText}>{selectedMarker.description}</Text>
          <Text style={styles.infoSpeed}>Скорость: {selectedMarker.speed} км/ч</Text>
          <Button title="Закрыть" onPress={function() { setSelectedMarker(null); }} />
        </View>
      )}
      
      <View style={styles.buttonContainer}>
        <Button 
          title="Обновить данные" 
          onPress={loadData}
          disabled={loading}
        />
      </View>
    </View>
  );
}

var styles = StyleSheet.create({
  container: { flex: 1 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: {
    fontSize: 18, fontWeight: 'bold', textAlign: 'center',
    padding: 12, backgroundColor: '#f0f0f0'
  },
  map: { flex: 1 },
  markerCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center'
  },
  markerDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#fff'
  },
  calloutContainer: {
    width: 200,
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  calloutTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 5
  },
  calloutText: {
    fontSize: 14,
    marginBottom: 5
  },
  calloutSpeed: {
    color: '#2196f3',
    fontWeight: 'bold',
    fontSize: 14
  },
  calloutFreeFlow: {
    color: '#666',
    fontSize: 12,
    marginTop: 3
  },
  infoPanel: {
    position: 'absolute',
    bottom: 80,
    left: 20,
    right: 20,
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5
  },
  infoSpeed: {
    fontSize: 16,
    color: '#2196f3',
    fontWeight: 'bold',
    marginBottom: 10
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 15,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#ddd'
  }
});

export default MapScreen;