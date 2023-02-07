var startDate = ""
var endDate = ""

/* Function to get start of button click */
function start() {
  startDate = new Date()
}

/* Funtion to get end of button click for pan/tilt */
function ptend(direction) {
  endDate = new Date()
  var seconds = (endDate.getTime() - startDate.getTime())/1000
  console.log(seconds)
  var time = Math.ceil(seconds)
  pantilt(direction, time)
  .then((data) => {
    console.log(data)
  });
}

/* Funtion to get end of button click for zoom */
function zmend(direction) {
  endDate = new Date()
  var seconds = (endDate.getTime() - startDate.getTime())/1000
  console.log(seconds)
  var time = Math.ceil(seconds)
  zoom(direction, time)
  .then((data) => {
    console.log(data)
  });
}

/* Send direction and length of button click to server */
async function pantilt(dir, qty) {
  const response = await fetch('/pantilt', {
    method: 'POST',
    headers: {
      'Content-type': 'application/json'
    },
    body: JSON.stringify({
      direction: dir, 
      time: qty
    })
  })
  return response.json()
}

/* Send direction and length of button click to server */
async function zoom(dir, qty) {
  const response = await fetch('/zoom', {
    method: 'POST',
    headers: {
      'Content-type': 'application/json'
    },
    body: JSON.stringify({
      direction: dir, 
      time: qty
    })
  })
  return response.json()
}