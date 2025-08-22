const axios = require('axios');

async function getCityCoords(city) {
  const apikey = process.env.OPENTRIPMAP_API_KEY;
  const { data } = await axios.get(`https://api.opentripmap.com/0.1/en/places/geoname`, {
    params: { name: city, apikey }
  });
  return { lat: data.lat, lon: data.lon };
}

module.exports = {
  async getAttractions(city) {
    const apikey = process.env.OPENTRIPMAP_API_KEY;
    if (!apikey) throw { status: 500, message: 'OPENTRIPMAP_API_KEY not set' };
    const { lat, lon } = await getCityCoords(city);
    const { data } = await axios.get(`https://api.opentripmap.com/0.1/en/places/radius`, {
      params: { apikey, radius: 5000, lon, lat, kinds: 'interesting_places', limit: 10 }
    });
    return data.features?.map(f => ({
      name: f.properties.name,
      kind: f.properties.kinds,
      dist: f.properties.dist
    })) || [];
  }
};
