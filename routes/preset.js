var express = require('express');
var router = express.Router();
var serialPort = require('../utils/serialport').serialPort
var presets = require('./storage/presets.json')

/* POST from client */
router.post('/', function(req, res) {
  /* Check preset sent */
  var preset = req.body.preset

  var zoom = presets[preset]['zoom'].replace(/ /g, "")
  var location = presets[preset]['location'].replace(/ /g, "")
  var current = req.body.name

  console.log(Buffer.from(zoom, 'hex'))
  console.log(Buffer.from(location, 'hex'))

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

  res.json({success: true, current: current});
});

module.exports = router;
