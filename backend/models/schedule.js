"use strict";
module.exports = (sequelize, DataTypes) => {
  const Schedule = sequelize.define(
    "Schedule",
    {
      flightNumber: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: {
            args: true,
            msg: "Flight Number is required.",
          },
          notNull: {
            args: true,
            msg: "Flight Number is required.",
          },
        },
      },
      time: { 
        type: DataTypes.DATE,
        allowNull: false,
        validate: {
          notEmpty: {
            args: true,
            msg: "Est. Departure Time is required.",
          },
          notNull: {
            args: true,
            msg: "Time is required.",
          },
        }, 
      },
      destinationCity: { 
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: {
            args: true,
            msg: "Destination City is required.",
          },
          notNull: {
            args: true,
            msg: "Destination City is required.",
          },
        }, 
      },
      status: { 
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: {
            args: true,
            msg: "Status is required.",
          },
          notNull: {
            args: true,
            msg: "Status is required.",
          },
        },
      },
    },
    {}
  );
  Schedule.associate = (models) => {
    Schedule.hasMany(models.Passenger, { foreignKey: "scheduleId" });
  };
  return Schedule;
};
