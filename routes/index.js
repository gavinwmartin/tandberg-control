var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { 
    title: 'Camera Control',
    preset1label: 'Whole Room',
    preset1cmd: "wholeroom",
    preset2label: 'Reading',
    preset2cmd: "reading",
    preset3label: 'Preaching B/C',
    preset3cmd: "preachingbc",
    preset4label: 'Preaching C/D',
    preset4cmd: "preachingcd",
    current: 'Not Set'
  });
});

module.exports = router;