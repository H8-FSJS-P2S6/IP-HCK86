const { Passenger, Schedule } = require('../models');

module.exports = {
  async list(req, res, next) {
    try {
      const data = await Passenger.findAll({ include: [Schedule] });
      res.json(data);
    } catch (err) { next(err); }
  },
  async create(req, res, next) {
    try {
      const created = await Passenger.create(req.body);
      res.status(201).json(created);
    } catch (err) { next(err); }
  },
  async get(req, res, next) {
    try {
      const data = await Passenger.findByPk(req.params.id, { include: [Schedule] });
      if (!data) throw { status: 404, message: 'Passenger not found' };
      res.json(data);
    } catch (err) { next(err); }
  },
  async update(req, res, next) {
    try {
      const data = await Passenger.findByPk(req.params.id);
      if (!data) throw { status: 404, message: 'Passenger not found' };
      await data.update(req.body);
      res.json(data);
    } catch (err) { next(err); }
  },
  async remove(req, res, next) {
    try {
      const data = await Passenger.findByPk(req.params.id);
      if (!data) throw { status: 404, message: 'Passenger not found' };
      await data.destroy();
      res.status(204).end();
    } catch (err) { next(err); }
  },
  async lookupByBarcode(req, res, next) {
    try {
      const { boardingBarcode } = req.query;
      const data = await Passenger.findOne({ where: { boardingBarcode }, include: [Schedule] });
      if (!data) throw { status: 404, message: 'Passenger not found' };
      res.json(data);
    } catch (err) { next(err); }
  }
};
