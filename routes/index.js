var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { 
    title: 'Camera Control',
    preset1: 'Whole Room',
    preset2: 'Reading',
    preset3: 'Preaching B/C',
    preset4: 'Preaching C/D',
    current: 'Not Set'
  });
});

module.exports = router;