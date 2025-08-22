const weatherService = require('../services/weatherService');
const sightseeingService = require('../services/sightseeingService');
const diningService = require('../services/diningService');

module.exports = {
  async weather(req, res, next) {
    try {
      const { city } = req.query;
      const data = await weatherService.getForecast(city);
      res.json(data);
    } catch (err) { next(err); }
  },
  async sightseeing(req, res, next) {
    try {
      const { city } = req.query;
      const data = await sightseeingService.getAttractions(city);
      res.json(data);
    } catch (err) { next(err); }
  },
  async dining(req, res, next) {
    try {
      const { city } = req.query;
      const data = await diningService.getDining(city);
      res.json(data);
    } catch (err) { next(err); }
  }
}
