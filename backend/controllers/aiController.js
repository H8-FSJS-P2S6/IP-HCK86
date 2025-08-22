const openaiService = require('../services/openaiService');

module.exports = {
  async tts(req, res, next) {
    try {
      const { text } = req.body;
      const { contentType, base64Audio } = await openaiService.textToSpeech(text);
      res.json({ contentType, base64Audio });
    } catch (err) { next(err); }
  },
  async stt(req, res, next) {
    try {
      const file = req.file; // audio file
      if (!file) throw { status: 400, message: 'Audio file is required' };
      const text = await openaiService.speechToText(file);
      res.json({ text });
    } catch (err) { next(err); }
  }
}
