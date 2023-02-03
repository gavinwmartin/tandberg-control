module.exports = {
  checkIp: function checkIp(req, res, next) {
    var allowed = ['193.237.134.173', '192.168.1.1', '92.11.233.131']
    var ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress
    var addr = ip.replace(/^.*:/, '')
    console.log(addr)
    for (var i = 0; i < allowed.length-1; i++) {
      if(addr == allowed[i]) {
        next()
      } else {
        res.sendStatus(401)
      }
    }
  }
}