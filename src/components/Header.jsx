import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sun, Cloud, CloudRain, Snowflake, Zap, CloudLightning, MapPin, Edit2, Check, X } from 'lucide-react';
import { getWeatherForCity, getLocalTime } from '../utils/api';
import { userStats } from '../data/mockData';

const weatherIcons = {
  sunny: Sun,
  'partly-cloudy': Cloud,
  rainy: CloudRain,
  snowy: Snowflake,
  stormy: CloudLightning,
  foggy: Cloud,
};

export default function Header() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState(() => {
    // Load from localStorage or default to Miami
    const savedCity = localStorage.getItem('userCity');
    return savedCity || 'Miami';
  });
  const [isEditingCity, setIsEditingCity] = useState(false);
  const [cityInput, setCityInput] = useState(() => {
    const savedCity = localStorage.getItem('userCity');
    return savedCity || 'Miami';
  });
  const [localTime, setLocalTime] = useState(null);

  useEffect(() => {
    loadWeather();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (weather?.timezone) {
      updateTime();
      const interval = setInterval(updateTime, 60000); // Update every minute
      return () => clearInterval(interval);
    }
  }, [weather?.timezone]);

  const updateTime = () => {
    if (weather?.timezone) {
      setLocalTime(getLocalTime(weather.timezone));
    }
  };

  const loadWeather = async () => {
    setLoading(true);
    try {
      const data = await getWeatherForCity(city);
      setWeather(data);
      setLocalTime(getLocalTime(data.timezone));
    } catch (error) {
      console.error('Weather loading error:', error);
      // Default fallback
      const defaultData = {
        temperature: 28,
        condition: 'sunny',
        description: 'Partly cloudy',
        city: city,
        timezone: 'America/New_York',
      };
      setWeather(defaultData);
      setLocalTime(getLocalTime('America/New_York'));
    }
    setLoading(false);
  };

  const handleCityChange = async () => {
    if (cityInput.trim()) {
      const newCity = cityInput.trim();
      setCity(newCity);
      localStorage.setItem('userCity', newCity);
      setIsEditingCity(false);
      await loadWeather();
    }
  };

  const handleCancelEdit = () => {
    setCityInput(city);
    setIsEditingCity(false);
  };

  const WeatherIcon = weather ? weatherIcons[weather.condition] || Cloud : Cloud;
  
  const greeting = localTime?.hours !== undefined
    ? localTime.hours < 12
      ? 'Good Morning'
      : localTime.hours < 18
      ? 'Good Afternoon'
      : 'Good Evening'
    : 'Hello';

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-xl sm:rounded-2xl p-2.5 sm:p-3 mb-3 sm:mb-4 shadow-lg"
    >
      <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 md:gap-3 lg:gap-4">
        {/* Left: Weather & City */}
        <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0 flex-wrap">
          {loading ? (
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-200 animate-pulse" />
          ) : weather ? (
            <>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="flex items-center gap-1.5 bg-primary-700/70 rounded-full px-2 sm:px-3 py-1 border border-secondary-400/40"
              >
                <WeatherIcon className="w-4 h-4 sm:w-5 sm:h-5 text-secondary-400" />
                <span className="text-sm sm:text-base font-bold text-secondary-300">
                  {weather.temperature}°C
                </span>
              </motion.div>
              {isEditingCity ? (
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={cityInput}
                    onChange={(e) => setCityInput(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') handleCityChange();
                      if (e.key === 'Escape') handleCancelEdit();
                    }}
                    className="px-2 py-1 text-xs sm:text-sm border border-secondary-400/40 rounded focus:outline-none focus:ring-2 focus:ring-secondary-400 bg-primary-700/50 text-white max-w-[100px] sm:max-w-[120px]"
                    autoFocus
                  />
                  <button
                    onClick={handleCityChange}
                    className="p-1 text-secondary-400 hover:bg-secondary-400/20 rounded transition-colors"
                  >
                    <Check className="w-3 h-3 sm:w-4 sm:h-4" />
                  </button>
                  <button
                    onClick={handleCancelEdit}
                    className="p-1 text-red-400 hover:bg-red-400/20 rounded transition-colors"
                  >
                    <X className="w-3 h-3 sm:w-4 sm:h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-secondary-400" />
                  <span className="text-xs sm:text-sm font-semibold text-white">
                    {weather.city || city}
                  </span>
                  <button
                    onClick={() => setIsEditingCity(true)}
                    className="p-0.5 sm:p-1 hover:bg-primary-700/30 rounded transition-colors"
                    title="Edit city"
                  >
                    <Edit2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary-400" />
                  </button>
                </div>
              )}
            </>
          ) : null}
        </div>

        {/* Center: Greeting */}
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-sm sm:text-base md:text-lg lg:text-xl font-bold gradient-text flex items-center gap-1 flex-shrink-0 w-full sm:w-auto justify-center sm:justify-start"
        >
          <span className="truncate">{greeting}, Learner!</span>
          <motion.span
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
            className="inline-block flex-shrink-0"
          >
            📘
          </motion.span>
        </motion.h1>

        {/* Right: Stats & Time */}
        <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3 flex-wrap w-full sm:w-auto justify-center sm:justify-end">
          {/* Stats */}
          <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
            <span className="flex items-center gap-0.5 sm:gap-1">
              <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-secondary-400 flex-shrink-0" />
              <span className="font-semibold text-white whitespace-nowrap">{userStats.xpThisWeek} XP</span>
              <span className="text-primary-200 hidden sm:inline">this week</span>
            </span>
            <span className="hidden sm:flex items-center gap-1">
              <span className="font-semibold text-white">{userStats.lessonsThisWeek}</span>
              <span className="text-primary-200">lessons</span>
            </span>
          </div>

          {/* Time and Date */}
          {localTime && (
            <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-primary-200 border-l border-primary-500/30 pl-1.5 sm:pl-2 md:pl-3">
              <div className="font-semibold text-white whitespace-nowrap">{localTime.time}</div>
              <div className="hidden sm:inline">{localTime.date}</div>
            </div>
          )}
        </div>
      </div>

      {/* Weather Description - Compact below */}
      {weather && (
        <p className="mt-2 text-xs text-primary-200 text-center sm:text-left">
          <span className="font-semibold text-secondary-300">{weather.description.toLowerCase()}</span> conditions — perfect for studying!
        </p>
      )}
    </motion.header>
  );
}
