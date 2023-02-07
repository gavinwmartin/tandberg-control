var express = require('express');
var router = express.Router();
var SerialPort = require('serialport').SerialPort

/* Open serial port using serialport */
// var port = process.env.SERIAL_PORT
// var serialPort = new SerialPort(port, {
//   baudRate: 9600,
//   dataBits: 8,
//   parity: false
// })

/* POST from client */
router.post('/', function(req, res) {
  var direction = req.body.direction
  var qty = req.body.time

  var pantilt = {
    up: "81 01 06 01 01 01 03 01 ff",
    down: "81 01 06 01 01 01 03 02 ff",
    left: "81 01 06 01 01 01 01 03 ff",
    right: "81 01 06 01 01 01 02 03 ff",
    upLeft: "81 01 06 01 01 01 01 01 ff",
    upRight: "81 01 06 01 01 01 02 01 ff",
    downLeft: "81 01 06 01 01 01 01 02 ff",
    downRight: "81 01 06 01 01 01 02 02 ff"
  }

  var hex = pantilt[direction].replace(/ /g, "")

  for (var i = 0; i < qty; i++) {
    console.log(hex)
    serialPort.write(Buffer.from(hex, 'hex'), function(err) {
      if (err) {
        return console.log("Error on write: ", err.message);
      }
      console.log("Message sent successfully");
    })
  }

  res.json({success: true, dir: hex});
});

module.exports = router;