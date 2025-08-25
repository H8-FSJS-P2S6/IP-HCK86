const { ChatLog, Passenger } = require('../models');

module.exports = {
  async list(req, res, next) {
    try { res.json(await ChatLog.findAll({ include: [Passenger] })); }
    catch (err) { next(err); }
  },
  async create(req, res, next) {
    try { res.status(201).json(await ChatLog.create(req.body)); }
    catch (err) { next(err); }
  }
};
