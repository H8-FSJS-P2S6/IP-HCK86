const axios = require("axios");
const { Passenger, Schedule } = require("../models");
const weatherService = require("../services/weatherService");
const sightseeingService = require("../services/sightseeingService");
const diningService = require("../services/diningService");
const {
  getFallbackAttractions,
  getFallbackRestaurants,
} = require("../helpers/fallbackAttractions");

module.exports = {
  // PUBLIC: Global weather for homepage (no auth required)
  // and 7-day forecasts
  async getWeatherPublic(req, res, next) {
    try {
      const majorCities = [
        "Jakarta",
        "Kuala Lumpur",
        "Ho Chi Minh City",
        "Hanoi",
        "Penang",
        "Bangkok",
        "Hong Kong",
        "Singapore",
        "Taipei",
        "Mumbai",
        "Perth",
        "Dubai",
        "Abu Dhabi",
        "Istanbul",
        "Tokyo",
        "Seoul",
        "Amsterdam",
      ];

      const weatherPromises = majorCities.map(async (city) => {
        try {
          const data = await weatherService.getForecast(city);
          return {
            city: data.city,
            current: {
              temperature: data.current.temperature,
              description: data.current.description,
              icon: data.current.icon,
            },
            forecast: data.forecast, // 5-day forecast
            status: "success",
          };
        } catch (error) {
          console.log(`Weather error for ${city}:`, error.message);
          return {
            city,
            error: "Weather data unavailable",
            status: "error",
          };
        }
      });

      const weatherData = await Promise.all(weatherPromises);

      res.json({
        message: "Global weather forecast for major destinations",
        destinations: weatherData,
        lastUpdated: new Date().toISOString(),
        totalCities: majorCities.length,
        successfulFetches: weatherData.filter((d) => d.status === "success")
          .length,
      });
    } catch (err) {
      next(err);
    }
  },

  // PROTECTED: Weather for passenger's specific destination
  async weather(req, res, next) {
    try {
      const { passengerId } = req.query;

      if (!passengerId) {
        throw { status: 400, message: "Passenger ID required" };
      }

      const passenger = await Passenger.findByPk(passengerId, {
        include: [{ model: Schedule }],
      });

      if (!passenger) {
        throw { status: 404, message: "Passenger not found" };
      }

      const destinationCity = passenger.Schedule.destinationCity;

      // Use weatherService for consistency - gets 7-day forecast
      const weatherData = await weatherService.getForecast(destinationCity);

      res.json({
        passenger: {
          id: passenger.id,
          name: `${passenger.firstName} ${passenger.lastName}`,
          destination: destinationCity,
          flight: passenger.Schedule.flightNumber,
        },
        weather: {
          city: weatherData.city,
          current: {
            temperature: weatherData.current.temperature,
            description: weatherData.current.description,
            humidity: weatherData.current.humidity,
            windSpeed: weatherData.current.windSpeed,
            icon: weatherData.current.icon,
          },
          forecast: weatherData.forecast, // 5-7 day forecast array
        },
        message: `Weather forecast for ${destinationCity}`,
        voiceMessage: `Hello ${
          passenger.firstName
        }, the weather in ${destinationCity} is currently ${
          weatherData.current.temperature
        } degrees Celsius with ${
          weatherData.current.description
        }. The forecast for the next few days shows temperatures ranging from ${Math.min(
          ...weatherData.forecast.map((f) => f.minTemp)
        )} to ${Math.max(
          ...weatherData.forecast.map((f) => f.maxTemp)
        )} degrees.`,
        lastUpdated: new Date().toISOString(),
      });
    } catch (err) {
      next(err);
    }
  },

  // PROTECTED: Sightseeing for passenger's destination
  // Get sightseeing places in passenger's destination
  async sightseeing(req, res, next) {
    try {
      const { passengerId } = req.query;
      
      if (!passengerId) {
        throw { status: 400, message: 'Passenger ID required' };
      }

      const passenger = await Passenger.findByPk(passengerId, {
        include: [{ model: Schedule }]
      });

      if (!passenger) {
        throw { status: 404, message: 'Passenger not found' };
      }

      const destinationCity = passenger.Schedule.destinationCity;

      try {
        // Use sightseeingService for consistency
        const attractionsData = await sightseeingService.getAttractions(destinationCity);
        
        let attractions = attractionsData.attractions || [];

        // Fallback if no attractions found
        if (attractions.length === 0) {
          attractions = getFallbackAttractions(destinationCity);
        }

        res.json({
          passenger: {
            name: `${passenger.firstName} ${passenger.lastName}`,
            destination: destinationCity
          },
          attractions,
          message: `Top sightseeing places in ${destinationCity}`,
          voiceMessage: `Here are some popular attractions in ${destinationCity}: ${attractions.slice(0, 3).map(a => a.name).join(', ')}.`
        });

      } catch (apiError) {
        console.error('Sightseeing API Error:', apiError.message);
        
        const fallbackAttractions = getFallbackAttractions(destinationCity);
        
        res.json({
          passenger: {
            name: `${passenger.firstName} ${passenger.lastName}`,
            destination: destinationCity
          },
          attractions: fallbackAttractions,
          message: `Popular sightseeing places in ${destinationCity}`,
          voiceMessage: `Here are some popular attractions in ${destinationCity}: ${fallbackAttractions.slice(0, 3).map(a => a.name).join(', ')}.`
        });
      }

    } catch (err) {
      next(err);
    }
  },

  // PROTECTED: Dining for passenger's destination
  async dining(req, res, next) {
    try {
      const { passengerId } = req.query;

      if (!passengerId) {
        throw { status: 400, message: "Passenger ID required" };
      }

      const passenger = await Passenger.findByPk(passengerId, {
        include: [{ model: Schedule }],
      });

      if (!passenger) {
        throw { status: 404, message: "Passenger not found" };
      }

      const destinationCity = passenger.Schedule.destinationCity;

      try {
        // Use diningService for consistency
        const diningData = await diningService.getDining(destinationCity);
        
        let restaurants = diningData.restaurants || [];

        // Fallback if no restaurants found
        if (restaurants.length === 0) {
          restaurants = getFallbackRestaurants(destinationCity);
        }

        res.json({
          passenger: {
            name: `${passenger.firstName} ${passenger.lastName}`,
            destination: destinationCity,
          },
          restaurants,
          message: `Popular dining places in ${destinationCity}`,
          voiceMessage: `Here are some recommended dining places in ${destinationCity}: ${restaurants.slice(0, 3).map(r => r.name).join(', ')}.`
        });

      } catch (apiError) {
        console.error('Dining API Error:', apiError.message);
        
        const fallbackRestaurants = getFallbackRestaurants(destinationCity);
        
        res.json({
          passenger: {
            name: `${passenger.firstName} ${passenger.lastName}`,
            destination: destinationCity,
          },
          restaurants: fallbackRestaurants,
          message: `Popular dining places in ${destinationCity}`,
          voiceMessage: `Here are some recommended dining places in ${destinationCity}: ${fallbackRestaurants.slice(0, 3).map(r => r.name).join(', ')}.`
        });
      }

    } catch (err) {
      next(err);
    }
  },

  // PROTECTED: Get passenger info by boarding barcode
  async passengerInfo(req, res, next) {
    try {
      const { boardingBarcode } = req.params;

      const passenger = await Passenger.findOne({
        where: { boardingBarcode },
        include: [{ model: Schedule }],
      });

      if (!passenger) {
        throw { status: 404, message: "Passenger not found" };
      }

      res.json({
        passenger: {
          id: passenger.id,
          firstName: passenger.firstName,
          lastName: passenger.lastName,
          boardingBarcode: passenger.boardingBarcode,
          seatClass: passenger.seatClass,
        },
        flight: {
          flightNumber: passenger.Schedule.flightNumber,
          destinationCity: passenger.Schedule.destinationCity,
          time: passenger.Schedule.time,
          status: passenger.Schedule.status,
        },
        greeting: `Hello ${passenger.firstName} ${passenger.lastName}! Welcome to CGK Airport. I can help you with weather forecast, sightseeing places, and dining recommendations for ${passenger.Schedule.destinationCity}. How may I assist you today?`,
      });
    } catch (err) {
      next(err);
    }
  },
};
