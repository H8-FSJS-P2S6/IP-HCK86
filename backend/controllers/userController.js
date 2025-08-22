const { User } = require("../models");
const { comparePassword } = require("../helpers/userBcrypt");
const { signToken } = require("../helpers/jwt");

module.exports = class UserController {
  static async addUser(req, res, next) {
    try {
      const { 
        name,
        email,
        password,
        role
      } = req.body;
      
      const newUser = await User.create({
        name,
        email,
        password,
        role: role || "Staff", 
      });

      res.status(201).json({
        message: "User registered successfully",
        data: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
        },
      });
    } catch (err) {
      console.log("Add User Error:", err);
      next(err);
    }
  }

  static async login(req, res, next) {
    try {
      const { email, password } = req.body;
      
      if (!email) {
        return res.status(400).json({ message: "Email is required" });
      }

      if (!password) {
        return res.status(400).json({ message: "Password is required" });
      }

      const user = await User.findOne({ where: { email } });
      if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      const isPasswordValid = comparePassword(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      const token = signToken({ id: user.id });
      res.status(200).json({ 
        message: "Login Success", 
        access_token: token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      });
    } catch (err) {
      console.log("Login error >>", err);
      next(err);
    }
  }

  static async list(req, res, next) {
    try {
      const users = await User.findAll({ 
        attributes: { exclude: ["password"] } 
      });
      res.status(200).json(users);
    } catch (err) {
      console.log("Err getUsers", err);
      next(err);
    }
  }

  static async get(req, res, next) {
    try {
      const user = await User.findByPk(req.params.id, {
        attributes: { exclude: ["password"] },
      });
      if (!user) throw { status: 404, message: "User not found" };
      res.json(user);
    } catch (err) {
      next(err);
    }
  }

  static async remove(req, res, next) {
    try {
      const user = await User.findByPk(req.params.id);
      if (!user) throw { status: 404, message: "User not found" };
      await user.destroy();
      res.status(204).end();
    } catch (err) {
      next(err);
    }
  }
};