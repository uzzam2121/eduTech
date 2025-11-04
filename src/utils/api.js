// API service functions

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent';

/**
 * Get AI response from Gemini API
 */
export async function getGeminiResponse(prompt, context = '') {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  
  if (!apiKey) {
    return {
      error: 'Gemini API key not configured. Please add VITE_GEMINI_API_KEY to your .env file.',
    };
  }

  try {
    const fullPrompt = context 
      ? `${context}\n\n${prompt}`
      : prompt;

    const response = await fetch(
      `${GEMINI_API_URL}?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: fullPrompt,
            }],
          }],
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || `API error: ${response.status}`);
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated.';
    
    return { text };
  } catch (error) {
    console.error('Gemini API error:', error);
    return {
      error: error.message || 'Failed to get AI response. Please check your API key and try again.',
    };
  }
}

// City coordinates lookup (common cities)
const cityCoordinates = {
  miami: { lat: 25.7617, lon: -80.1918, timezone: 'America/New_York' },
  newyork: { lat: 40.7128, lon: -74.0060, timezone: 'America/New_York' },
  london: { lat: 51.5074, lon: -0.1278, timezone: 'Europe/London' },
  paris: { lat: 48.8566, lon: 2.3522, timezone: 'Europe/Paris' },
  tokyo: { lat: 35.6762, lon: 139.6503, timezone: 'Asia/Tokyo' },
  sydney: { lat: -33.8688, lon: 151.2093, timezone: 'Australia/Sydney' },
  dubai: { lat: 25.2048, lon: 55.2708, timezone: 'Asia/Dubai' },
  losangeles: { lat: 34.0522, lon: -118.2437, timezone: 'America/Los_Angeles' },
};

/**
 * Get coordinates for a city name
 */
async function getCityCoordinates(cityName) {
  const cityKey = cityName.toLowerCase().replace(/\s+/g, '');
  if (cityCoordinates[cityKey]) {
    return cityCoordinates[cityKey];
  }

  // Fallback: Try to geocode using a free API
  try {
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1`
    );
    const data = await response.json();
    if (data.results && data.results.length > 0) {
      const result = data.results[0];
      return {
        lat: result.latitude,
        lon: result.longitude,
        timezone: result.timezone || 'UTC',
      };
    }
  } catch (error) {
    console.error('Geocoding error:', error);
  }

  // Default to Miami if city not found
  return cityCoordinates.miami;
}

/**
 * Get weather data from Open-Meteo API
 */
export async function getWeather(latitude = 25.7617, longitude = -80.1918, timezone = 'America/New_York') {
  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&timezone=${encodeURIComponent(timezone)}`
    );

    if (!response.ok) {
      throw new Error('Weather API error');
    }

    const data = await response.json();
    const current = data.current_weather;

    return {
      temperature: Math.round(current.temperature),
      condition: getWeatherCondition(current.weathercode),
      description: getWeatherDescription(current.weathercode),
      timezone: timezone,
    };
  } catch (error) {
    console.error('Weather API error:', error);
    // Return default weather if API fails
    return {
      temperature: 28,
      condition: 'sunny',
      description: 'Partly cloudy',
      timezone: timezone,
    };
  }
}

/**
 * Get weather for a city by name (defaults to Miami)
 */
export async function getWeatherForCity(cityName = 'Miami') {
  const coords = await getCityCoordinates(cityName);
  const weather = await getWeather(coords.lat, coords.lon, coords.timezone);
  return {
    ...weather,
    city: cityName,
    coordinates: coords,
  };
}

/**
 * Get current time and date for a timezone
 */
export function getLocalTime(timezone = 'America/New_York') {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });

    const dateFormatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    const timeFormatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });

    const now = new Date();
    return {
      fullDateTime: formatter.format(now),
      date: dateFormatter.format(now),
      time: timeFormatter.format(now),
      hours: new Date(now.toLocaleString('en-US', { timeZone: timezone })).getHours(),
    };
  } catch (error) {
    console.error('Timezone error:', error);
    const now = new Date();
    return {
      fullDateTime: now.toLocaleString(),
      date: now.toLocaleDateString(),
      time: now.toLocaleTimeString(),
      hours: now.getHours(),
    };
  }
}

function getWeatherCondition(code) {
  // WMO Weather interpretation codes
  if (code === 0) return 'sunny';
  if (code >= 1 && code <= 3) return 'partly-cloudy';
  if (code >= 45 && code <= 48) return 'foggy';
  if (code >= 51 && code <= 67) return 'rainy';
  if (code >= 71 && code <= 77) return 'snowy';
  if (code >= 80 && code <= 82) return 'rainy';
  if (code >= 85 && code <= 86) return 'snowy';
  if (code >= 95 && code <= 99) return 'stormy';
  return 'partly-cloudy';
}

function getWeatherDescription(code) {
  const descriptions = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    56: 'Light freezing drizzle',
    57: 'Dense freezing drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    66: 'Light freezing rain',
    67: 'Heavy freezing rain',
    71: 'Slight snow',
    73: 'Moderate snow',
    75: 'Heavy snow',
    77: 'Snow grains',
    80: 'Slight rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    85: 'Slight snow showers',
    86: 'Heavy snow showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with slight hail',
    99: 'Thunderstorm with heavy hail',
  };
  
  return descriptions[code] || 'Unknown';
}

