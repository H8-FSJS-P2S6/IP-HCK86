const { Schedule } = require("../models");
const flightScheduleService = require("../services/flightScheduleService");
const moment = require("moment-timezone");

module.exports = {
  // Get all schedules (existing database records)
  async list(req, res, next) {
    try {
      const schedules = await Schedule.findAll({
        order: [["time", "ASC"]],
      });
      res.json(schedules);
    } catch (err) {
      next(err);
    }
  },

  // Get real-time CGK departures
  async departures(req, res, next) {
    try {
      console.log("Getting CGK departures...");

      const flights = await flightScheduleService.getCGKDepartures();

      res.json({
        airport: "CGK - Soekarno-Hatta International Airport",
        timezone: "WIB (UTC+7)",
        currentTime: moment().tz("Asia/Jakarta").format("HH:mm WIB"),
        type: "departures",
        flights: flights,
        total: flights.length,
        lastUpdated: moment().tz("Asia/Jakarta").format("HH:mm WIB"),
        message: `Found ${flights.length} departure flights (times in Jakarta timezone)`,
      });
    } catch (err) {
      console.error("Departures error:", err);
      next(err);
    }
  },

  // Sync departures data to database
  async syncDepartures(req, res, next) {
    try {
      console.log("Syncing departures to database...");

      // Get real-time flight data
      const flights = await flightScheduleService.getCGKDepartures();

      const syncResults = {
        created: 0,
        updated: 0,
        errors: 0,
        flights: [],
      };

      for (const flight of flights) {
        try {
          // Convert time format for database (DATE type expects full datetime)
          const departureTime = moment()
            .tz("Asia/Jakarta")
            .set({
              hour: parseInt(flight.scheduledTime.split(":")[0]),
              minute: parseInt(flight.scheduledTime.split(":")[1]),
              second: 0,
              millisecond: 0,
            })
            .toDate();

          // Check if flight already exists
          const existingFlight = await Schedule.findOne({
            where: { flightNumber: flight.flightNumber },
          });

          if (existingFlight) {
            // Update existing flight
            await existingFlight.update({
              time: departureTime,
              destinationCity: flight.destinationCity,
              status: flight.status,
            });

            syncResults.updated++;
            syncResults.flights.push({
              flightNumber: flight.flightNumber,
              action: "updated",
              data: existingFlight,
            });
          } else {
            // Create new flight record
            const newSchedule = await Schedule.create({
              flightNumber: flight.flightNumber,
              time: departureTime,
              destinationCity: flight.destinationCity,
              status: flight.status,
            });

            syncResults.created++;
            syncResults.flights.push({
              flightNumber: flight.flightNumber,
              action: "created",
              data: newSchedule,
            });
          }
        } catch (flightError) {
          console.error(
            `Error syncing flight ${flight.flightNumber}:`,
            flightError.message
          );
          syncResults.errors++;
        }
      }

      res.json({
        message: "Flight data synchronization completed",
        summary: {
          totalFlights: flights.length,
          created: syncResults.created,
          updated: syncResults.updated,
          errors: syncResults.errors,
        },
        syncedFlights: syncResults.flights,
        syncTime: moment().tz("Asia/Jakarta").format("DD MMM YYYY, HH:mm WIB"),
      });
    } catch (err) {
      console.error("Sync error:", err);
      next(err);
    }
  },

  // Get real-time CGK arrivals
  async arrivals(req, res, next) {
    try {
      console.log("Getting CGK arrivals...");

      const flights = await flightScheduleService.getCGKArrivals();

      res.json({
        airport: "CGK - Soekarno-Hatta International Airport",
        timezone: "WIB (UTC+7)",
        currentTime: moment()
          .tz("Asia/Jakarta")
          .format("DD MMM YYYY, HH:mm:ss WIB"),
        type: "arrivals",
        flights: flights,
        total: flights.length,
        lastUpdated: moment()
          .tz("Asia/Jakarta")
          .format("DD MMM YYYY, HH:mm:ss WIB"),
        message: `Found ${flights.length} arrival flights (times in Jakarta timezone)`,
      });
    } catch (err) {
      console.error("Arrivals error:", err);
      next(err);
    }
  },

  // Get specific flight details
  async flightDetails(req, res, next) {
    try {
      const { flightNumber } = req.params;
      const { date } = req.query;

      console.log(`Getting flight details for ${flightNumber}`);

      const flightData = await flightScheduleService.getFlightDetails(
        flightNumber,
        date
      );

      if (!flightData) {
        return res.status(404).json({
          message: "Flight not found",
          flightNumber: flightNumber,
          searchDate: date || "today",
          currentTime: moment()
            .tz("Asia/Jakarta")
            .format("DD MMM YYYY, HH:mm:ss WIB"),
        });
      }

      res.json({
        flight: flightData,
        timezone: "WIB (UTC+7)",
        currentTime: moment()
          .tz("Asia/Jakarta")
          .format("DD MMM YYYY, HH:mm:ss WIB"),
        message: `Flight details for ${flightNumber} (times in Jakarta timezone)`,
      });
    } catch (err) {
      console.error("Flight details error:", err);
      next(err);
    }
  },

  // Original CRUD operations
  async create(req, res, next) {
    try {
      const schedule = await Schedule.create(req.body);
      res.status(201).json({ message: "Schedule Manual created", data: schedule });
    } catch (err) {
      next(err);
    }
  },

  async get(req, res, next) {
    try {
      const data = await Schedule.findByPk(req.params.id);
      if (!data) throw { status: 404, message: "Schedule not found" };
      res.json(data);
    } catch (err) {
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const data = await Schedule.findByPk(req.params.id);
      if (!data) throw { status: 404, message: "Schedule not found" };
      await data.update(req.body);
      res.json(data);
    } catch (err) {
      next(err);
    }
  },

  async remove(req, res, next) {
    try {
      const data = await Schedule.findByPk(req.params.id);
      if (!data) throw { status: 404, message: "Schedule not found" };
      await data.destroy();
      res.status(200).json({ message: "Schedule is deleted" });
    } catch (err) {
      next(err);
    }
  },
};
