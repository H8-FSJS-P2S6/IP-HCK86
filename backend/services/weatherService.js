const axios = require('axios');

module.exports = {
  async getForecast(city) {
    const apiKey = process.env.OPENWEATHER_API_KEY;
    if (!apiKey) throw { status: 500, message: 'OPENWEATHER_API_KEY not set' };
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;
    const { data } = await axios.get(url);
    // Simplify response to next 5 items
    return {
      city: data.city?.name,
      list: data.list?.slice(0, 5)?.map(x => ({
        dt: x.dt, temp: x.main.temp, weather: x.weather[0]?.description, wind: x.wind.speed
      }))
    };
  }
};
