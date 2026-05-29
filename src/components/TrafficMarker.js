import React from 'react';
import { Marker, Callout } from 'react-native-maps';
import { getMarkerColor } from '../data/trafficData';

function TrafficMarker(props) {
  var marker = props.marker;
  var color = getMarkerColor(marker.level);
  
  return (
    <Marker
      coordinate={marker.coordinate}
      title={marker.title}
      description={marker.description}
    >
      {/* Кружок маркера */}
      <View style={{
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: color,
        borderWidth: 2,
        borderColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <View style={{
          width: 10,
          height: 10,
          borderRadius: 5,
          backgroundColor: '#fff'
        }} />
      </View>
      
      {/* Всплывающее окно */}
      <Callout>
        <View style={{
          backgroundColor: '#fff',
          padding: 10,
          borderRadius: 5,
          width: 200
        }}>
          <Text style={{ fontWeight: 'bold', fontSize: 16, marginBottom: 5 }}>
            {marker.title}
          </Text>
          <Text style={{ marginBottom: 3 }}>{marker.description}</Text>
          <Text style={{ color: '#666' }}>Скорость: {marker.speed} км/ч</Text>
        </View>
      </Callout>
    </Marker>
  );
}

export default TrafficMarker;