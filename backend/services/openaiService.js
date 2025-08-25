const OpenAI = require('openai');
const fs = require('fs');

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

module.exports = {
  async textToSpeech(text) {
    const voice = process.env.OPENAI_TTS_VOICE || 'alloy';
    // Generate TTS (mp3 base64) - use Chat TTS via audio.speech API (SDK abstracts details)
    const response = await client.audio.speech.create({
      model: 'gpt-4o-mini-tts',
      voice,
      input: text,
      format: 'mp3'
    });
    const arrayBuffer = await response.arrayBuffer();
    const base64Audio = Buffer.from(arrayBuffer).toString('base64');
    return { contentType: 'audio/mpeg', base64Audio };
  },

  async speechToText(file) {
    const response = await client.audio.transcriptions.create({
      file: fs.createReadStream(file.path),
      model: 'whisper-1'
    });
    return response.text;
  }
}
