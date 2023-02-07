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

  var zoom = {
    in: "81 01 04 07 21 ff",
    out: "81 01 04 07 31 ff"
  }

  var hex = zoom[direction].replace(/ /g, "")

  for (var i = 0; i < qty; i++) {
    console.log(hex)
    serialPort.write(Buffer.from(hex, 'hex'), function(err) {
      if (err) {
        return console.log("Error on write: ", err.message);
      }
      console.log("Message sent successfully");
    })
  }

  res.json({success: true, dir: zoom[direction]});
});

module.exports = router;