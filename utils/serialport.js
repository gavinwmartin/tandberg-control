
var SerialPort = require('serialport').SerialPort

/* Open serial port using serialport */
var port = process.env.SERIAL_PORT
var serialPort = new SerialPort(port,{
  baudRate: 9600,
  dataBits: 8,
  parity: false
})

module.exports = {
  serialPort: serialPort
}

serialPort.on('data', function (data) {
  console.log('Data:', data)
  console.log('Data:', data.toString('hex'))
})

// module.exports = {
//   presetSend: function presetSend(zoom, location) {
//     serialPort.write(Buffer.from(zoom, 'hex'), function(err) {
//       if (err) {
//         return console.log("Error on write: ", err.message);
//       }
//       console.log("Message sent successfully");
//     });
  
//     serialPort.write(Buffer.from(location, 'hex'), function(err) {
//       if (err) {
//         return console.log("Error on write: ", err.message);
//       }
//       console.log("Message sent successfully");
//     });
//   },
//   generalSend: function generalSend(command, qty) {
//     for (var i = 0; i < qty; i++) {
//       console.log(command)
//       serialPort.write(Buffer.from(command, 'hex'), function(err) {
//         if (err) {
//           return console.log("Error on write: ", err.message);
//         }
//         console.log("Message sent successfully");
//       })
//     }
//   }
// }