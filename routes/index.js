var express = require('express');
var router = express.Router();
var presets = require('./storage/presets.json');

/* GET home page. */
router.get('/', function(req, res, next) {
  // var preset = JSON.parse(presets)
  res.render('index', { 
    title: 'Camera Control',
    preset1label: presets[1]['name'],
    preset2label: presets[2]['name'],
    preset3label: presets[3]['name'],
    preset4label: presets[4]['name'],
    current: 'Not Set'
  });
});

module.exports = router;