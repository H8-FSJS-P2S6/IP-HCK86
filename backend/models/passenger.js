"use strict";
module.exports = (sequelize, DataTypes) => {
  const Passenger = sequelize.define(
    "Passenger",
    {
      firstName: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: {
            args: true,
            msg: "First Name is required.",
          },
          notNull: {
            args: true,
            msg: "First Name is required.",
          },
        },
      },
      lastName: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: {
            args: true,
            msg: "Last Name is required.",
          },
          notNull: {
            args: true,
            msg: "Last Name is required.",
          },
        },
      },
      boardingBarcode: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
         validate: {
          notEmpty: {
            args: true,
            msg: "Boarding Barcode is required.",
          },
          notNull: {
            args: true,
            msg: "Boarding Barcode is required.",
          },
        },
      },
      seatClass: {
        type: DataTypes.ENUM("ECONOMY", "PREMIUM_ECO", "BUSINESS", "FIRST"),
        allowNull: false,
      },
      scheduleId: { type: DataTypes.INTEGER, allowNull: false },
    },
    {}
  );

  Passenger.associate = (models) => {
    Passenger.belongsTo(models.Schedule, { foreignKey: "scheduleId" });
    Passenger.hasMany(models.ChatLog, { foreignKey: "passengerId" });
  };
  return Passenger;
};
