const jwt = require("jsonwebtoken");
const { OAuth2Client } = require("google-auth-library");
const { User } = require("../models");
const { comparePassword } = require("../helpers/userBcrypt"); // Add this import
const { signToken } = require("../helpers/jwt"); // Add this import

module.exports = {
  async register(req, res, next) {
    try {
      const { name, email, password, role } = req.body;
      const user = await User.create({
        name,
        email,
        password,
        role: role || "staff",
      });
      res.status(201).json({ id: user.id, email: user.email });
    } catch (err) {
      next(err);
    }
  },

  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      
      if (!email || !password) {
        throw { status: 400, message: 'Email and password are required' };
      }

      const user = await User.findOne({ where: { email } });
      if (!user) {
        throw { status: 401, message: 'Invalid email or password' };
      }

      // Use comparePassword helper function directly
      const isValid = comparePassword(password, user.password);
      if (!isValid) {
        throw { status: 401, message: 'Invalid email or password' };
      }

      const token = signToken({ id: user.id });
      res.json({
        access_token: token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      });
    } catch (err) {
      next(err);
    }
  },

  async googleLogin(req, res, next) {
    try {
      const { credential } = req.body; // Google ID token
      const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
      const ticket = await client.verifyIdToken({
        idToken: credential,
        audience:
          process.env.GOOGLE_CLIENT_AUDIENCE || process.env.GOOGLE_CLIENT_ID,
      });
      const payload = ticket.getPayload();
      const [user] = await User.findOrCreate({
        where: { email: payload.email },
        defaults: {
          name: payload.name || payload.email.split("@")[0],
          password: (Math.random() + Date.now()).toString(36),
          role: "staff",
        },
      });
      
      // Use consistent JWT signing method
      const token = signToken({ id: user.id, role: user.role });
      res.json({
        access_token: token,
        user: {
          id: user.id,
          name: user.name,
          role: user.role,
          email: user.email,
        },
      });
    } catch (err) {
      next(err);
    }
  }
};