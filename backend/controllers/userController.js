const { User } = require("../models");

module.exports = {
  async list(req, res, next) {
    try {
      res.json(await User.findAll({ attributes: { exclude: ["password"] } }));
    } catch (err) {
      next(err);
    }
  },
  async get(req, res, next) {
    try {
      const user = await User.findByPk(req.params.id, {
        attributes: { exclude: ["password"] },
      });
      if (!user) throw { status: 404, message: "User not found" };
      res.json(user);
    } catch (err) {
      next(err);
    }
  },
  async remove(req, res, next) {
    try {
      const user = await User.findByPk(req.params.id);
      if (!user) throw { status: 404, message: "User not found" };
      await user.destroy();
      res.status(204).end();
    } catch (err) {
      next(err);
    }
  },
};
