const axios = require('axios');

const weatherService = {
  // Get current weather
  async getCurrentWeather(city) {
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`
      );

      return {
        temperature: Math.round(response.data.main.temp),
        description: response.data.weather[0].description,
        // humidity: response.data.main.humidity,
        // windSpeed: response.data.wind.speed,
        icon: response.data.weather[0].icon,
        city: city
      };
    } catch (error) {
      throw new Error(`Weather data unavailable for ${city}`);
    }
  },

  // Get 5-day forecast (every 3 hours)
  async getForecast(city) {
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`
      );

      // Group by day (OpenWeatherMap gives 3-hour intervals)
      const dailyForecasts = {};
      
      response.data.list.forEach(item => {
        const date = new Date(item.dt * 1000).toDateString();
        
        if (!dailyForecasts[date]) {
          dailyForecasts[date] = {
            date: date,
            temperatures: [],
            descriptions: [],
            // humidity: [],
            // windSpeed: [],
            icons: []
          };
        }
        
        dailyForecasts[date].temperatures.push(item.main.temp);
        dailyForecasts[date].descriptions.push(item.weather[0].description);
        // dailyForecasts[date].humidity.push(item.main.humidity);
        // dailyForecasts[date].windSpeed.push(item.wind.speed);
        dailyForecasts[date].icons.push(item.weather[0].icon);
      });

      // Process daily data
      const forecast = Object.values(dailyForecasts).slice(0, 5).map(day => ({
        date: day.date,
        maxTemp: Math.round(Math.max(...day.temperatures)),
        minTemp: Math.round(Math.min(...day.temperatures)),
        avgTemp: Math.round(day.temperatures.reduce((a, b) => a + b) / day.temperatures.length),
        description: this.getMostCommonValue(day.descriptions),
        // humidity: Math.round(day.humidity.reduce((a, b) => a + b) / day.humidity.length),
        // windSpeed: Math.round(day.windSpeed.reduce((a, b) => a + b) / day.windSpeed.length),
        icon: this.getMostCommonValue(day.icons)
      }));

      // Get current weather for today
      const current = await this.getCurrentWeather(city);

      return {
        city: city,
        current: current,
        forecast: forecast
      };
    } catch (error) {
      throw new Error(`Forecast data unavailable for ${city}`);
    }
  },

  // Helper function to get most common value in array
  getMostCommonValue(arr) {
    const counts = {};
    arr.forEach(item => {
      counts[item] = (counts[item] || 0) + 1;
    });
    return Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
  }
};

module.exports = weatherService;

// const axios = require('axios');

// module.exports = {
//   async getForecast(city) {
//     const apiKey = process.env.OPENWEATHER_API_KEY;
//     if (!apiKey) throw { status: 500, message: 'OPENWEATHER_API_KEY not set' };
//     const url = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;
//     const { data } = await axios.get(url);
//     // Simplify response to next 5 items
//     return {
//       city: data.city?.name,
//       list: data.list?.slice(0, 5)?.map(x => ({
//         dt: x.dt, temp: x.main.temp, weather: x.weather[0]?.description, wind: x.wind.speed
//       }))
//     };
//   }
// };
