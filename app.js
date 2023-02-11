var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var bodyParser = require('body-parser')
var logger = require('morgan');
require('dotenv').config();

var checkUser = require('./routes/request')

var indexRouter = require('./routes/index');
var presetRouter = require('./routes/preset');
var controllerRouter = require('./routes/controller');
var pantiltRouter = require('./routes/pantilt');
var zoomRouter = require('./routes/zoom');
var createpresetRouter = require('./routes/createpreset');

var app = express();

app.all('*', checkUser.checkIp);

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json())
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/preset', presetRouter);
app.use('/controller', controllerRouter);
app.use('/pantilt', pantiltRouter);
app.use('/zoom', zoomRouter);
app.use('/create-preset', createpresetRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
