const axios = require('axios');

module.exports = {
  async getDining(city) {
    const key = process.env.FOURSQUARE_API_KEY;
    if (!key) throw { status: 500, message: 'FOURSQUARE_API_KEY not set' };
    const { data } = await axios.get('https://api.foursquare.com/v3/places/search', {
      headers: { Authorization: key },
      params: { query: 'street food', near: city, limit: 10, sort: 'RELEVANCE' }
    });
    return data.results?.map(r => ({
      name: r.name,
      address: r.location?.formatted_address,
      category: r.categories?.[0]?.name,
      distance: r.distance
    })) || [];
  }
};
