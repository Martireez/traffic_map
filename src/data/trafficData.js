// API ключ TomTom (вставь свой ключ вместо 'YOUR_API_KEY')
var API_KEY = 'kSYuLbop4ZpXpliVgoUgtU8gW4p3TXpU';

// Базовый URL API
var BASE_URL = 'https://api.tomtom.com/traffic/services/4/flowSegmentData/absolute/10/json';

// Координаты для Москвы (можно менять)
var KALUGA_CENTER = {
  latitude: 54.5074,
  longitude: 36.2514
};

// Функция получения данных о трафике
export async function fetchTrafficData() {
  try {
    var url = `${BASE_URL}?key=${API_KEY}&point=${KALUGA_CENTER.latitude},${KALUGA_CENTER.longitude}&radius=5000`;
    
    var response = await fetch(url);
    var data = await response.json();
    
    // Преобразуем данные в наш формат
    return parseTrafficData(data);
  } catch (error) {
    console.log('Ошибка получения данных:', error);
    return getMockData(); // Возвращаем моковые данные при ошибке
  }
}

// Парсинг данных API
function parseTrafficData(apiData) {
  var markers = [];
  
  // TomTom возвращает данные о скорости и загруженности
  var speed = apiData.flowSegmentData.currentSpeed;
  var freeFlowSpeed = apiData.flowSegmentData.freeFlowSpeed;
  var trafficLevel = calculateTrafficLevel(speed, freeFlowSpeed);
  
  markers.push({
    id: 1,
    coordinate: MOSCOW_CENTER,
    title: "Текущая локация",
    description: getTrafficDescription(trafficLevel),
    level: trafficLevel,
    speed: speed,
    freeFlowSpeed: freeFlowSpeed
  });
  
  return markers;
}

// Определение уровня трафика
function calculateTrafficLevel(currentSpeed, freeFlowSpeed) {
  var ratio = currentSpeed / freeFlowSpeed;
  
  if (ratio > 0.8) return 'free';      // Свободно (>80% от свободной скорости)
  if (ratio > 0.5) return 'medium';    // Средняя загрузка (50-80%)
  return 'heavy';                       // Пробка (<50%)
}

// Описание трафика
function getTrafficDescription(level) {
  if (level === 'free') return 'Свободно';
  if (level === 'medium') return 'Средняя загрузка';
  return 'Пробка!';
}

// Моковые данные (если API не доступен)
function getMockData() {
  return [
    {
      id: 1,
      coordinate: { latitude: 54.5074, longitude: 36.2514 },
      title: "Площадь Победы",
      description: "Свободно",
      level: "free",
      speed: 50
    },
    {
      id: 2,
      coordinate: { latitude: 54.5100, longitude: 36.2600 },
      title: "Улица Кирова",
      description: "Средняя загрузка",
      level: "medium",
      speed: 30
    },
    {
      id: 3,
      coordinate: { latitude: 54.5050, longitude: 36.2450 },
      title: "Московская улица",
      description: "Пробка!",
      level: "heavy",
      speed: 10
    }
  ];
}

// Получение цвета маркера
export function getMarkerColor(level) {
  if (level === 'free') return '#4caf50';
  if (level === 'medium') return '#ffeb3b';
  if (level === 'heavy') return '#f44336';
  return '#999';
}