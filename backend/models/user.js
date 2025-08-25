'use strict';
const {
  Model
} = require('sequelize');
const { hashPassword, checkPassword } = require('../helpers/userBcrypt');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      // define association here
    }
  }
  User.init({
    name: DataTypes.STRING,
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          notEmpty: {
            args: true,
            msg: "E-mail is required",
          },
          notNull: {
            args: true,
            msg: "E-mail is required",
          },
          isEmail: {
            args: true,
            msg: "E-mail format is incorrect",
          },
        },
      },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "Password is required"},
          notNull: { msg: "Password is required"},
          len: {
            args: [5],
            msg: "Password must be at least 5 characters",
          },
        },
      },
    role: {
      type: DataTypes.STRING,
      defaultValue: "Staff",
    }
  }, {
    sequelize,
    modelName: 'User',
  });
  
  User.beforeCreate((user) => {
    user.password = hashPassword(user.password);
  });

  // Add the missing instance method
  User.prototype.checkPassword = function(plainPassword) {
    return checkPassword(plainPassword, this.password);
  };

  return User;
};