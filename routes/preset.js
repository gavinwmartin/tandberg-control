var express = require('express');
var router = express.Router();
var SerialPort = require("serialport").SerialPort;

var port = "COM5"
    // var port = "USB\VID_067B&PID_23A3\CTAWB116L16"
var serialPort = new SerialPort({
  path: port, 
  baudRate: 9600
})

/* GET users listing. */
router.post('/', function(req, res, next) {
  var preset = req.body.preset
  var serial = {
    wholeroom: "8101044700000002ff",
    wholeroom1: "810106020101000109010000010ff",
    reading2: "b'\x03\x01'",
    reading1: "8101044700050904ff",
    reading: "8101060201010001090400000306ff",
    preachingbc: "8101044700060b07ff",
    preachingcd: "8101044700060b08ff"
  }

  var message = serial[preset]
  var current = req.body.name

  console.log(message)

  serialPort.write(message, function(err) {
    if (err) {
      return console.log("Error on write: ", err.message);
    }
    console.log("Message sent successfully");
  });

  serialPort.on('data', function (data) {
    console.log('Data:', data)
  })


  // const promise = new Promise((resolve, reject) => {

  //   SerialPort.list().then(ports => {
  //     ports.forEach(function(port) {
  //         console.log(port.path)
  //     })
  //   })

  //   var port = "COM5"
  //   // var port = "USB\VID_067B&PID_23A3\CTAWB116L16"
  //   var serialPort = new SerialPort({
  //     path: port, 
  //     baudRate: 9600
  //   })
  //   serialPort.write(message, function(err) {
  //     if (err) {
  //       return console.log("Error on write: ", err.message);
  //     }
  //     console.log("Message sent successfully");
  //     return "Message sent now"
  //   });
  // })

  // const data = promise;

  // console.log(data)



  // var port = "COM2"
  // var serialPort = new SerialPort({
  //   port: "COM5",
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
