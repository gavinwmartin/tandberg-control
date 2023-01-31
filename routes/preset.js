var express = require('express');
var router = express.Router();
var SerialPort = require("serialport")

/* GET users listing. */
router.post('/', function(req, res, next) {
  console.log(req.body.preset)
  var preset = req.body.preset

  if (preset == "reading") {
    var message = "8101044700050904ff"
  } else if (preset == "preaching-bc") {
    var message = "8101044700060b07ff"
  } else if (preset == "preaching-cd") {
    var message = "8101044700060b08ff"
  } else if (preset == "wholeroom") {
    var message = "8101044700000002ff"
  }

  var port = "COM3"
  var serialPort = new SerialPort(port, {
    baudRate: 9600
  });
  serialPort.write(message, function(err) {
    if (err) {
      return console.log("Error on write: ", err.message);
    }
    console.log("Message sent successfully");
  });

  res.json({success: true});
});

module.exports = router;
