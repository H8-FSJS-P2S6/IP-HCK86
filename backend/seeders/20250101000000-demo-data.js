'use strict';

const usersData = require('../data/users.json');
const schedulesData = require('../data/schedules.json');
const passengersData = require('../data/passengers.json');
const { hashPassword } = require("../helpers/userBcrypt");

module.exports = {
  async up (queryInterface) {
    // Add timestamps to the data
    const schedules = schedulesData.map(schedule => ({
      ...schedule,
      time: new Date(schedule.time),
      createdAt: new Date(),
      updatedAt: new Date()
    }));

    const users = usersData.map(user => ({
      ...user,
      password: hashPassword(user.password),
      createdAt: new Date(),
      updatedAt: new Date()
    }));

    const passengers = passengersData.map(passenger => ({
      ...passenger,
      createdAt: new Date(),
      updatedAt: new Date()
    }));

    await queryInterface.bulkInsert('Schedules', schedules, {});
    await queryInterface.bulkInsert('Users', users, {});
    await queryInterface.bulkInsert('Passengers', passengers, {});
  },

  async down (queryInterface) {
    await queryInterface.bulkDelete('ChatLogs', null, {});
    await queryInterface.bulkDelete('Passengers', null, {});
    await queryInterface.bulkDelete('Schedules', null, {});
    await queryInterface.bulkDelete('Users', null, {});
  }
};
