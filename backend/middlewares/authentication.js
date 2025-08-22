const jwt = require('jsonwebtoken');
const { User } = require('../models');

module.exports = async function authentication(req, res, next) {
  try {
    const { authorization } = req.headers;
    if (!authorization) throw { status: 401, message: 'Missing token' };
    const token = authorization.split(' ')[1];
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findByPk(payload.id);
    if (!user) throw { status: 401, message: 'Invalid user' };
    req.user = { id: user.id, role: user.role, email: user.email, name: user.name };
    next();
  } catch (err) {
    next(err);
  }
}
