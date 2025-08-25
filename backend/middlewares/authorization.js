module.exports = function authorization(roles = []) {
  return function (req, res, next) {
    try {
      if (!roles.length) return next();
      if (!req.user) throw { status: 401, message: 'Unauthenticated' };
      if (!roles.includes(req.user.role)) throw { status: 403, message: 'Forbidden' };
      next();
    } catch (err) {
      next(err);
    }
  }
}
