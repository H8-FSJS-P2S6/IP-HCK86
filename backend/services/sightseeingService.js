const axios = require('axios');

module.exports = {
  async getAttractions(city) {
    try {
      // Get city coordinates first
      const geonameResponse = await axios.get(
        `https://api.opentripmap.com/0.1/en/places/geoname?name=${encodeURIComponent(city)}&apikey=${process.env.OPENTRIPMAP_API_KEY}`
      );

      if (!geonameResponse.data || !geonameResponse.data.lat || !geonameResponse.data.lon) {
        throw new Error('City coordinates not found');
      }

      const { lat, lon } = geonameResponse.data;

      // Get attractions using OpenTripMap
      const attractionKinds = [
        'architecture',
        'other_buildings_and_structures',
        'historic_architecture', 
        'interesting_places',
        'fortifications',
        'historical_places',
        'beaches',
        'tourist_attractions',
        'museums',
        'churches',
        'monuments'
      ].join(',');

      const placesResponse = await axios.get(
        `https://api.opentripmap.com/0.1/en/places/radius?radius=50000&lon=${lon}&lat=${lat}&kinds=${encodeURIComponent(attractionKinds)}&format=json&limit=20&apikey=${process.env.OPENTRIPMAP_API_KEY}`
      );

      const attractions = placesResponse.data
        .filter(place => place.name && place.name.trim() !== '')
        .slice(0, 5)
        .map(place => ({
          name: place.name,
          category: place.kinds ? place.kinds.split(',')[0].replace(/_/g, ' ') : 'attraction',
          distance: `${(place.dist / 1000).toFixed(1)} km from city center`
        }));

      return {
        city: city,
        attractions: attractions
      };

    } catch (error) {
      throw new Error(`Attractions data unavailable for ${city}: ${error.message}`);
    }
  }
};
