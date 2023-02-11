var express = require('express');
var router = express.Router();
var serialPort = require("../utils/serialport").serialPort

/* POST from client */
router.post('/', function(req, res) {
  var direction = req.body.direction
  var qty = req.body.time
  var speed = req.body.speed

  var secs = (qty*speed)*10

  var zoom = {
    in: "81 01 04 07 21 ff",
    out: "81 01 04 07 31 ff",
    stop: "81 01 04 07 00 ff"
  }

  var hex = zoom[direction].replace(/ /g, "")
  var stop = zoom['stop'].replace(/ /g, "")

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

  res.json({success: true, dir: zoom[direction]});
});

module.exports = router;