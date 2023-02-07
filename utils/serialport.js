
var SerialPort = require('serialport').SerialPort

/* Open serial port using serialport */
var port = process.env.SERIAL_PORT
var serialPort = new SerialPort({
  path: port,
  baudRate: 9600,
  dataBits: 8,
  parity: false
})

serialPort.on('data', function (data) {
  console.log('Data:', data)
  console.log('Data:', data.toString('hex'))
})

module.exports = {
  serialPort: serialPort
}