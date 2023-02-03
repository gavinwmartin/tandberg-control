var express = require('express');
var router = express.Router();
var SerialPort = require("serialport").SerialPort;

/* Open serial port using serialport */
var port = "COM3"
var serialPort = new SerialPort({
  path: port, 
  baudRate: 9600,
  dataBits: 8,
  parity: false
})

/* POST from client */
router.post('/', function(req, res, next) {
  /* Check preset sent */
  var preset = req.body.preset

  /* Original preset values */
  var serial = {
    wholeroom1: "81090447ff",
    wholeroom3: "81 01 06 01 00 00 03 01 ff",
    wholeroom2: "8101044700000002ff",
    wholeroom: "810106020101000109010000010ff",
    reading1: "8101044700050904ff",
    reading: "8101060201010001090400000306ff",
    preachingbc: "8101044700060b07ff",
    preachingcd: "8101044700060b08ff"
  }

  /* Bytes values (as hex above) */
  var bytes = {
    reading: "b'\x81\x01\x04G\x00\x05\t\x04\xff'",
    reading2: "b'\x81\x01\x06\x02\x01\x01\x00\x01\t\x04\x00\x00\x03\x06\xff'",
    wholeroom: "b'\x81\x01\x04G\x00\x00\x00\x02\xff'",
    wholeroom2: "b'\x81\x01\x06\x02\x01\x01\x00\x01\t\x01\x00\x00\x01\x0f\xff'",
    preachingbc: "b'\x81\x01\x04G\x00\x06\x0b\x07\xff'",
    preachingbc2: "b'\x81\x01\x06\x02\x01\x01\x00\x01\x08\x02\x00\x00\x03\x0f\xff'",
    preachingcd: "b'\x81\x01\x04G\x00\x06\x0b\x08\xff'",
    preachingcd2: "b'\x81\x01\x06\x02\x01\x01\x00\x01\n\t\x00\x00\x03\x0f\xff'"
  }

  /* All serial commands in hex */
  var serialNew = {
    reading: "8101044700050904ff",
    reading2: "8101060201010001090400000306ff",
    wholeroom: "8101044700000002ff",
    wholeroom2: "810106020101000109010000010fff",
    preachingbc: "8101044700060b07ff",
    preachingbc2: "810106020101000108020000030fff",
    preachingcd: "8101044700060b08ff",
    preachingcd2: "81010602010100010a090000030fff"
  }

  /* Sorted hex commands by preset, zoom & ptz location */
  var serialSorted = {
    wholeroom: {
      zoom: "8101044700050904ff",
      location: "8101060201010001090400000306ff"
    },
    reading: {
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

  var message = serial[preset]
  var zoom = serialSorted[preset]['zoom']
  console.log('Zoom: '+zoom)
  var location = serialSorted[preset]['location']
  console.log('Location: '+location)
  var current = req.body.name

  console.log(Buffer.from(message, 'hex'))

  serialPort.write(Buffer.from(message, 'hex'), function(err) {
    if (err) {
      return console.log("Error on write: ", err.message);
    }
    console.log("Message sent successfully");
  });

  serialPort.on('data', function (data) {
    console.log('Data:', data)
    console.log('Data:', data.toString('hex'))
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
