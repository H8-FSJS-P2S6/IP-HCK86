const axios = require('axios');

module.exports = {
  async getDining(city) {
    try {
      // Get city coordinates first
      const geonameResponse = await axios.get(
        `https://api.opentripmap.com/0.1/en/places/geoname?name=${encodeURIComponent(city)}&apikey=${process.env.OPENTRIPMAP_API_KEY}`
      );

      if (!geonameResponse.data || !geonameResponse.data.lat || !geonameResponse.data.lon) {
        throw new Error('City coordinates not found');
      }

      const { lat, lon } = geonameResponse.data;

      // Get dining places using OpenTripMap
      const diningKinds = [
        'restaurants',
        'food_courts', 
        'fast_food',
        'bars',
        'cafes'
      ].join(',');

      const placesResponse = await axios.get(
        `https://api.opentripmap.com/0.1/en/places/radius?radius=25000&lon=${lon}&lat=${lat}&kinds=${encodeURIComponent(diningKinds)}&format=json&limit=15&apikey=${process.env.OPENTRIPMAP_API_KEY}`
      );

      const restaurants = placesResponse.data
        .filter(place => place.name && place.name.trim() !== '')
        .slice(0, 5)
        .map(place => ({
          name: place.name,
          category: place.kinds ? place.kinds.split(',')[0].replace(/_/g, ' ') : 'restaurant',
          address: `${(place.dist / 1000).toFixed(1)} km from city center`,
          rating: 'Popular local choice'
        }));

      return {
        city: city,
        restaurants: restaurants
      };

    } catch (error) {
      throw new Error(`Dining data unavailable for ${city}: ${error.message}`);
    }
  }
};