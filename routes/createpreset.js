var express = require('express');
var router = express.Router();
var serialPort = require("../utils/serialport").serialPort
var fs = require("fs");
var presets = require('./storage/presets.json')

/* GET home page. */
router.get('/', function(req, res, next) {
  var inquiries = {
    zoom: "81 09 04 47 ff",
    pantilt: "81 09 06 12 ff"
  }

  var zoom = inquiries['zoom'].replace(/ /g, "")
  var pantilt = inquiries['pantilt'].replace(/ /g, "")

  var zoomres = ''
  var pantiltres = ''

  serialPort.write(Buffer.from(zoom, 'hex'), function(err) {
    if (err) {
      return console.log("Error on write: ", err.message);
    }
    console.log(serialPort.read())
      zoomres = serialPort.read()
    // serialPort.on('data', function (data) {
    //   console.log(data)
    //   zoomres = data.toString('hex')
    // })
  })

  // serialPort.write(Buffer.from(pantilt, 'hex'), function(err) {
  //   if (err) {
  //     return console.log("Error on write: ", err.message);
  //   }
  //   serialPort.on('data', function (data) {
  //     console.log(data)
  //     pantiltres = data.toString('hex')
  //   })
  // })

  res.render('preset', { 
    title: 'Create Preset',
    zoomloc: zoomres,
    pantiltloc: pantiltres
  });
});

router.post('/', function(req, res, next) {
  var pname = req.body.name
  var zoom = req.body.zoom
  var pantilt = req.body.pantilt
  var preset = req.body.preset
  var cmdname = pname.replace(/[^a-zA-Z]+/g, '').toLowerCase()
  presets[preset]['name'] = pname
  presets[preset]['cmdname'] = cmdname
  presets[preset]['zoom'] = zoom
  presets[preset]['location'] = pantilt
  fs.writeFileSync(__dirname + '/storage/presets.json', JSON.stringify(presets, null, 2))
  res.redirect('/create-preset')
})

module.exports = router;