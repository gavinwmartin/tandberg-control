var express = require('express');
var router = express.Router();
var serialPort = require("../utils/serialport").serialPort

/* POST from client */
router.post('/', function(req, res) {
  var direction = req.body.direction
  // var qty = req.body.time
  // var speed = req.body.speed

  // var secs = qty*speed

  var pantilt = {
    up: "81 01 06 01 01 01 03 01 ff",
    down: "81 01 06 01 01 01 03 02 ff",
    left: "81 01 06 01 01 01 01 03 ff",
    right: "81 01 06 01 01 01 02 03 ff",
    upLeft: "81 01 06 01 01 01 01 01 ff",
    upRight: "81 01 06 01 01 01 02 01 ff",
    downLeft: "81 01 06 01 01 01 01 02 ff",
    downRight: "81 01 06 01 01 01 02 02 ff",
    stop: "81 01 06 01 03 03 03 03 ff"
  }

  var hex = pantilt[direction].replace(/ /g, "")
  var stop = pantilt['stop'].replace(/ /g, "")

  console.log(hex)

  serialPort.write(Buffer.from(hex, 'hex'), function(err) {
    if (err) {
      return console.log("Error on write: ", err.message);
    }
    console.log("Message sent successfully");
  })

  // setTimeout(() => {
  //   serialPort.write(Buffer.from(stop, 'hex'), function(err) {
  //     if (err) {
  //       return console.log("Error on write: ", err.message);
  //     }
  //     console.log("Message sent successfully");
  //   })
  // }, secs)

  res.json({success: true, dir: hex});
});

module.exports = router;