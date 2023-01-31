var express = require('express');
var router = express.Router();
var SerialPort = require("serialport")

/* GET users listing. */
router.post('/', function(req, res, next) {
  console.log(req.body.preset)
  var preset = req.body.preset

  var message = "8101044700000002ff"
  var current = "Whole Room"

  if (preset == "reading") {
    message = "8101044700050904ff"
    current = "Reading"
  } else if (preset == "preaching-bc") {
    message = "8101044700060b07ff"
    current = "Preaching B/C"
  } else if (preset == "preaching-cd") {
    message = "8101044700060b08ff"
    current = "Preaching C/D"
  } else if (preset == "wholeroom") {
    message = "8101044700000002ff"
    current = "Whole Room"
  }

  // var port = "COM3"
  // var serialPort = new SerialPort(port, {
  //   baudRate: 9600
  // });
  // serialPort.write(message, function(err) {
  //   if (err) {
  //     return console.log("Error on write: ", err.message);
  //   }
  //   console.log("Message sent successfully");
  // });
  res.json({success: true, current: current});
});

module.exports = router;
