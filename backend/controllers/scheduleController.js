const { Schedule } = require('../models');

module.exports = {
  async list(req, res, next) {
    try { res.json(await Schedule.findAll()); }
    catch (err) { next(err); }
  },
  async create(req, res, next) {
    try { res.status(201).json(await Schedule.create(req.body)); }
    catch (err) { next(err); }
  },
  async get(req, res, next) {
    try {
      const data = await Schedule.findByPk(req.params.id);
      if (!data) throw { status: 404, message: 'Schedule not found' };
      res.json(data);
    } catch (err) { next(err); }
  },
  async update(req, res, next) {
    try {
      const data = await Schedule.findByPk(req.params.id);
      if (!data) throw { status: 404, message: 'Schedule not found' };
      await data.update(req.body);
      res.json(data);
    } catch (err) { next(err); }
  },
  async remove(req, res, next) {
    try {
      const data = await Schedule.findByPk(req.params.id);
      if (!data) throw { status: 404, message: 'Schedule not found' };
      await data.destroy();
      res.status(204).end();
    } catch (err) { next(err); }
  }
};
