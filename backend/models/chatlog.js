"use strict";
module.exports = (sequelize, DataTypes) => {
  const ChatLog = sequelize.define(
    "ChatLog",
    {
      passengerId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          notEmpty: {
            args: true,
            msg: "Passenger ID is required.",
          },
          notNull: {
            args: true,
            msg: "Passenger ID is required.",
          },
        },
      },
      role: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: {
            args: true,
            msg: "Role is required.",
          },
          notNull: {
            args: true,
            msg: "Role is required.",
          },
        },
      },
      content: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
    },
    {}
  );
  ChatLog.associate = (models) => {
    ChatLog.belongsTo(models.Passenger, { foreignKey: "passengerId" });
  };
  return ChatLog;
};
