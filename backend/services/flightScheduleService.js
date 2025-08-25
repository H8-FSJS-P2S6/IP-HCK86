const axios = require("axios");
const moment = require("moment-timezone");
const { Schedule } = require("../models");

const flightScheduleService = {
  // Convert UTC time to Jakarta timezone (WIB)
  convertToJakartaTime(utcTime) {
    if (!utcTime) return null;
    return moment.utc(utcTime).tz("Asia/Jakarta").format("HH:mm");
  },

  // Get formatted Jakarta time for display
  getJakartaTimeDisplay(utcTime) {
    if (!utcTime) return null;
    return moment.utc(utcTime).tz("Asia/Jakarta").format("HH:mm WIB");
  },

  // Get current Jakarta time - LOCAL TIME ONLY
  getCurrentJakartaTime() {
    return moment().tz("Asia/Jakarta").format("HH:mm WIB");
  },

  // Get real-time departures from CGK Airport
  async getCGKDepartures() {
    try {
      console.log("Fetching CGK departures...");

      const response = await axios.get(
        `http://api.aviationstack.com/v1/flights?access_key=${process.env.AVIATION_STACK_API_KEY}&dep_iata=CGK&flight_status=scheduled,active&limit=30`
      );

      console.log("Aviation Stack API response status:", response.status);
      console.log(
        "Aviation Stack API data count:",
        response.data?.data?.length || 0
      );

      if (
        response.data &&
        response.data.data &&
        response.data.data.length > 0
      ) {
        const flights = response.data.data
          .filter(
            (flight) =>
              flight.departure.iata === "CGK" && flight.arrival.iata !== "CGK"
          )
          .map((flight) => ({
            flightNumber: flight.flight.iata || flight.flight.icao,
            airline: flight.airline?.name || "Unknown Airline",
            destinationCity: this.getDestinationCity(flight.arrival.iata),
            destinationAirport: flight.arrival.iata,
            destinationCountry: flight.arrival.timezone || "Unknown",

            // Convert all times to Jakarta timezone - LOCAL TIME ONLY
            scheduledTime: this.convertToJakartaTime(
              flight.departure.scheduled
            ),
            scheduledTimeDisplay: this.getJakartaTimeDisplay(
              flight.departure.scheduled
            ),
            estimatedTime: this.convertToJakartaTime(
              flight.departure.estimated || flight.departure.scheduled
            ),
            estimatedTimeDisplay: this.getJakartaTimeDisplay(
              flight.departure.estimated || flight.departure.scheduled
            ),
            actualTime: this.convertToJakartaTime(flight.departure.actual),
            actualTimeDisplay: this.getJakartaTimeDisplay(
              flight.departure.actual
            ),

            status: this.mapFlightStatus(flight.flight_status),
            gate: flight.departure.gate || "TBA",
            terminal: flight.departure.terminal || "3",
            aircraft: flight.aircraft?.registration || "Unknown",
            delay: flight.departure.delay || 0,
          }));

        console.log(`Processed ${flights.length} flights from API`);

        if (flights.length > 0) {
          return flights;
        }
      }

      // If API fails or returns no data, use comprehensive fallback
      console.log("API returned no data, using fallback departures");
      return this.getFallbackDepartures();
    } catch (error) {
      console.error("Aviation Stack API Error:", error.message);
      console.log("Using fallback departures due to API error");
      return this.getFallbackDepartures();
    }
  },

  // // Get real-time arrivals to CGK Airport
  // async getCGKArrivals() {
  //   try {
  //     console.log('Fetching CGK arrivals...');

  //     const response = await axios.get(
  //       `http://api.aviationstack.com/v1/flights?access_key=${process.env.AVIATION_STACK_API_KEY}&arr_iata=CGK&flight_status=scheduled,active,landed&limit=30`
  //     );

  //     if (response.data && response.data.data) {
  //       const flights = response.data.data
  //         .filter(flight => flight.arrival.iata === 'CGK')
  //         .map(flight => ({
  //           flightNumber: flight.flight.iata || flight.flight.icao,
  //           airline: flight.airline?.name || 'Unknown Airline',
  //           originCity: this.getDestinationCity(flight.departure.iata),
  //           originAirport: flight.departure.iata,
  //           originCountry: flight.departure.timezone || 'Unknown',

  //           // Convert all times to Jakarta timezone
  //           scheduledTime: this.convertToJakartaTime(flight.arrival.scheduled),
  //           scheduledTimeDisplay: this.getJakartaTimeDisplay(flight.arrival.scheduled),
  //           estimatedTime: this.convertToJakartaTime(flight.arrival.estimated || flight.arrival.scheduled),
  //           estimatedTimeDisplay: this.getJakartaTimeDisplay(flight.arrival.estimated || flight.arrival.scheduled),
  //           actualTime: this.convertToJakartaTime(flight.arrival.actual),
  //           actualTimeDisplay: this.getJakartaTimeDisplay(flight.arrival.actual),

  //           status: this.mapFlightStatus(flight.flight_status),
  //           gate: flight.arrival.gate || 'TBA',
  //           terminal: flight.arrival.terminal || '3',
  //           aircraft: flight.aircraft?.registration || 'Unknown',
  //           delay: flight.arrival.delay || 0
  //         }));

  //       return flights;
  //     }

  //     return [];
  //   } catch (error) {
  //     console.error('Aviation Stack API Error:', error.message);
  //     return this.getFallbackArrivals();
  //   }
  // },

  // // Get specific flight details
  // async getFlightDetails(flightNumber, date = null) {
  //   try {
  //     const searchDate = date || new Date().toISOString().split('T')[0];

  //     console.log(`Fetching details for flight ${flightNumber} on ${searchDate}`);

  //     const response = await axios.get(
  //       `http://api.aviationstack.com/v1/flights?access_key=${process.env.AVIATION_STACK_API_KEY}&flight_iata=${flightNumber}&flight_date=${searchDate}`
  //     );

  //     if (response.data && response.data.data && response.data.data.length > 0) {
  //       const flight = response.data.data[0];

  //       return {
  //         flightNumber: flight.flight.iata,
  //         airline: flight.airline?.name || 'Unknown',
  //         departure: {
  //           airport: flight.departure.airport,
  //           iata: flight.departure.iata,
  //           city: this.getDestinationCity(flight.departure.iata),

  //           // All times in Jakarta timezone
  //           scheduled: this.convertToJakartaTime(flight.departure.scheduled),
  //           scheduledDisplay: this.getJakartaTimeDisplay(flight.departure.scheduled),
  //           estimated: this.convertToJakartaTime(flight.departure.estimated),
  //           estimatedDisplay: this.getJakartaTimeDisplay(flight.departure.estimated),
  //           actual: this.convertToJakartaTime(flight.departure.actual),
  //           actualDisplay: this.getJakartaTimeDisplay(flight.departure.actual),

  //           gate: flight.departure.gate,
  //           terminal: flight.departure.terminal,
  //           delay: flight.departure.delay
  //         },
  //         arrival: {
  //           airport: flight.arrival.airport,
  //           iata: flight.arrival.iata,
  //           city: this.getDestinationCity(flight.arrival.iata),

  //           // All times in Jakarta timezone
  //           scheduled: this.convertToJakartaTime(flight.arrival.scheduled),
  //           scheduledDisplay: this.getJakartaTimeDisplay(flight.arrival.scheduled),
  //           estimated: this.convertToJakartaTime(flight.arrival.estimated),
  //           estimatedDisplay: this.getJakartaTimeDisplay(flight.arrival.estimated),
  //           actual: this.convertToJakartaTime(flight.arrival.actual),
  //           actualDisplay: this.getJakartaTimeDisplay(flight.arrival.actual),

  //           gate: flight.arrival.gate,
  //           terminal: flight.arrival.terminal,
  //           delay: flight.arrival.delay
  //         },
  //         status: this.mapFlightStatus(flight.flight_status),
  //         aircraft: {
  //           registration: flight.aircraft?.registration,
  //           iata: flight.aircraft?.iata
  //         }
  //       };
  //     }

  //     return null;
  //   } catch (error) {
  //     console.error('Flight Details API Error:', error.message);
  //     throw new Error(`Flight details unavailable: ${error.message}`);
  //   }
  // },

  // Map airport codes to city names
  getDestinationCity(iataCode) {
    const airportCities = {
      BKI: "Kota Kinabalu",
      KUL: "Kuala Lumpur",
      SGN: "Ho Chi Minh City",
      HAN: "Hanoi",
      PEN: "Penang",
      DMK: "Bangkok",
      HKG: "Hong Kong",
      CMB: "Colombo",
      SIN: "Singapore",
      TPE: "Taipei",
      MCT: "Muscat",
      BOM: "Mumbai",
      PER: "Perth",
      JHB: "Johor Bahru",
      DXB: "Dubai",
      DOH: "Doha",
      AUH: "Abu Dhabi",
      CAN: "Guangzhou",
      SYD: "Sydney",
      ISL: "Istanbul",
      HND: "Tokyo",
      ICN: "Seoul",
      AMS: "Amsterdam",
      DEL: "New Delhi",
      LHR: "London",
      CDG: "Paris",
      FRA: "Frankfurt",
    };

    return airportCities[iataCode] || iataCode;
  },

  // Map API flight status to our system
  mapFlightStatus(apiStatus) {
    const statusMap = {
      scheduled: "On Time",
      active: "In Flight",
      landed: "Arrived",
      cancelled: "Cancelled",
      incident: "Delayed",
      diverted: "Diverted",
    };

    return statusMap[apiStatus] || "Unknown";
  },

  // Fallback departures data with Jakarta time
  getFallbackDepartures() {
    const now = moment().tz('Asia/Jakarta');
    const flights = [];
    
    // Your destination list with realistic flight schedules
    const destinations = [
      { code: 'BKI', city: 'Kota Kinabalu', airline: 'AirAsia', flight: 'QZ8551', gate: 'B01', hours: 1 },
      { code: 'KUL', city: 'Kuala Lumpur', airline: 'Malaysia Airlines', flight: 'MH0724', gate: 'A15', hours: 2 },
      { code: 'SGN', city: 'Ho Chi Minh City', airline: 'VietJet Air', flight: 'VJ0803', gate: 'C05', hours: 3 },
      { code: 'HAN', city: 'Hanoi', airline: 'Vietnam Airlines', flight: 'VN0562', gate: 'C08', hours: 4 },
      { code: 'PEN', city: 'Penang', airline: 'AirAsia', flight: 'AK0406', gate: 'B03', hours: 5 },
      { code: 'BKK', city: 'Bangkok', airline: 'Thai Airways', flight: 'TG0434', gate: 'A08', hours: 6 },
      { code: 'HKG', city: 'Hong Kong', airline: 'Cathay Pacific', flight: 'CX0796', gate: 'A12', hours: 7 },
      { code: 'CMB', city: 'Colombo', airline: 'SriLankan Airlines', flight: 'UL0324', gate: 'C12', hours: 8 },
      { code: 'SIN', city: 'Singapore', airline: 'Singapore Airlines', flight: 'SQ0964', gate: 'A05', hours: 1.5 },
      { code: 'TPE', city: 'Taipei', airline: 'EVA Air', flight: 'BR0255', gate: 'C15', hours: 9 },
      { code: 'MCT', city: 'Muscat', airline: 'Oman Air', flight: 'WY0896', gate: 'D02', hours: 10 },
      { code: 'BOM', city: 'Mumbai', airline: 'IndiGo', flight: '6E0065', gate: 'D05', hours: 11 },
      { code: 'PER', city: 'Perth', airline: 'Jetstar', flight: 'JQ0082', gate: 'D08', hours: 12 },
      { code: 'JHB', city: 'Johor Bahru', airline: 'Malindo Air', flight: 'OD0162', gate: 'B07', hours: 2.5 },
      { code: 'DXB', city: 'Dubai', airline: 'Emirates', flight: 'EK0398', gate: 'E01', hours: 13 },
      { code: 'DOH', city: 'Doha', airline: 'Qatar Airways', flight: 'QR0956', gate: 'E03', hours: 14 },
      { code: 'AUH', city: 'Abu Dhabi', airline: 'Etihad Airways', flight: 'EY0474', gate: 'E05', hours: 15 },
      { code: 'CAN', city: 'Guangzhou', airline: 'China Southern', flight: 'CZ0388', gate: 'F01', hours: 16 },
      { code: 'SYD', city: 'Sydney', airline: 'Qantas', flight: 'QF0042', gate: 'F03', hours: 17 },
      { code: 'ISL', city: 'Istanbul', airline: 'Turkish Airlines', flight: 'TK0066', gate: 'F05', hours: 18 },
      { code: 'NRT', city: 'Tokyo', airline: 'Japan Airlines', flight: 'JL0720', gate: 'G01', hours: 19 },
      { code: 'ICN', city: 'Seoul', airline: 'Korean Air', flight: 'KE0628', gate: 'G03', hours: 20 },
      { code: 'AMS', city: 'Amsterdam', airline: 'KLM', flight: 'KL0810', gate: 'G05', hours: 21 }
    ];

    destinations.forEach((dest, index) => {
      const departureTime = now.clone().add(dest.hours, 'hours');
      const status = index % 5 === 0 ? 'Delayed' : (index % 7 === 0 ? 'Boarding' : 'On Time');
      
      flights.push({
        flightNumber: dest.flight,
        airline: dest.airline,
        destinationCity: dest.city,
        destinationAirport: dest.code,
        scheduledTime: departureTime.format('HH:mm'),
        scheduledTimeDisplay: departureTime.format('HH:mm WIB'),
        estimatedTime: departureTime.format('HH:mm'),
        estimatedTimeDisplay: departureTime.format('HH:mm WIB'),
        status: status,
        gate: dest.gate,
        terminal: '3',
        aircraft: `Flight ${dest.flight}`
      });
    });

    return flights;
  }

  // Fallback arrivals data with Jakarta time
  // getFallbackArrivals() {
  //   const now = moment().tz('Asia/Jakarta');

  //   return [
  //     {
  //       flightNumber: 'SQ964',
  //       airline: 'Singapore Airlines',
  //       originCity: 'Singapore',
  //       originAirport: 'SIN',
  //       scheduledTime: now.clone().add(1, 'hours').format('YYYY-MM-DD HH:mm:ss'),
  //       scheduledTimeDisplay: now.clone().add(1, 'hours').format('DD MMM YYYY, HH:mm WIB'),
  //       status: 'In Flight',
  //       gate: 'C08',
  //       terminal: '3'
  //     }
  //   ];
  // }
};

module.exports = flightScheduleService;
