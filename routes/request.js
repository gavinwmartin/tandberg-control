module.exports = {
  checkIp: function checkIp(req, res, next) {
    var allowed = ['193.237.134.173', '192.168.1.1', '92.11.233.131', '1', '192']
    var ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress
    var addr = ip.replace(/^.*:/, '')
    var local = ip.split('.',1)[0]
    var found = false
    allowed.forEach((allow) => {
      if (addr == allow || local == allow) {
        found = true
      }
    })
    found ? next() : res.sendStatus(401)
  }
}