var express = require('express');
var router = express.Router();
var SerialPort = require('serialport').SerialPort
var serialPort = require('../utils/serialport').serialPort

/* Open serial port using serialport */
// var port = process.env.SERIAL_PORT
// var serialPort = new SerialPort(port,{
//   baudRate: 9600,
//   dataBits: 8,
//   parity: false
// })

/* POST from client */
router.post('/', function(req, res) {
  /* Check preset sent */
  var preset = req.body.preset

  /* Sorted hex commands by preset, zoom & ptz location */
  var serialSorted = {
    reading: {
      zoom: "8101044700050904ff",
      location: "8101060201010001090400000306ff"
    },
    wholeroom: {
      zoom: "8101044700000002ff",
      location: "810106020101000109010000010fff"
    },
    preachingbc: {
      zoom: "8101044700060b07ff",
      location: "810106020101000108020000030fff"
    },
    preachingcd: {
      zoom: "8101044700060b08ff",
      location: "81010602010100010a090000030fff"
    }
  }

  var zoom = serialSorted[preset]['zoom']
  var location = serialSorted[preset]['location']
  var current = req.body.name

  console.log(Buffer.from(zoom, 'hex'))

  serialPort.write(Buffer.from(zoom, 'hex'), function(err) {
    if (err) {
      return console.log("Error on write: ", err.message);
    }
    console.log("Message sent successfully");
  });

  serialPort.write(Buffer.from(location, 'hex'), function(err) {
    if (err) {
      return console.log("Error on write: ", err.message);
    }
    console.log("Message sent successfully");
  });

  serialPort.on('data', function (data) {
    console.log('Data:', data)
    console.log('Data:', data.toString('hex'))
  })

  res.json({success: true, current: current});
});

module.exports = router;
