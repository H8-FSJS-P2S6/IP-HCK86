const QRCode = require("qrcode");
const path = require("path");
const fs = require("fs");
const { Passenger } = require("../models");

module.exports = {
  async generate(req, res, next) {
    try {
      const passenger = await Passenger.findByPk(req.params.id);
      if (!passenger) throw { status: 404, message: "Passenger not found" };

      const dir = path.join(__dirname, "..", "public", "qrcodes");
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

      const text = JSON.stringify({
        boardingBarcode: passenger.boardingBarcode,
        passengerId: passenger.id,
      });
      const filePath = path.join(dir, `passenger-${passenger.id}.png`);
      await QRCode.toFile(filePath, text, { width: 400 });
      const publicUrl = `/public/qrcodes/passenger-${passenger.id}.png`;
      res.status(201).json({ message: "QR generated", url: publicUrl });
    } catch (err) {
      next(err);
    }
  },
};
