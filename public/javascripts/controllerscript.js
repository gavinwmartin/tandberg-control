// var startDate = ""
// var endDate = ""
// var speed = ""

// /* Function to get start of button click */
// function start() {
//   startDate = new Date()
//   speed = document.getElementById('speed').value
// }

// /* Funtion to get end of button click for pan/tilt */
// function ptend(direction) {
//   endDate = new Date()
//   var seconds = (endDate.getTime() - startDate.getTime())/1000
//   console.log(seconds)
//   console.log(speed)
//   var time = Math.ceil(seconds)
//   pantilt(direction, time, speed)
//   .then((data) => {
//     console.log(data)
//   });
// }

// /* Funtion to get end of button click for zoom */
// function zmend(direction) {
//   endDate = new Date()
//   var seconds = (endDate.getTime() - startDate.getTime())/1000
//   console.log(seconds)
//   var time = Math.ceil(seconds)
//   zoom(direction, time, speed)
//   .then((data) => {
//     console.log(data)
//   });
// }

// /* Send direction and length of button click to server */
// async function pantilt(dir, qty, spd) {
//   const response = await fetch('/pantilt', {
//     method: 'POST',
//     headers: {
//       'Content-type': 'application/json'
//     },
//     body: JSON.stringify({
//       direction: dir, 
//       time: qty,
//       speed: spd
//     })
//   })
//   return response.json()
// }

// /* Send direction and length of button click to server */
// async function zoom(dir, qty, spd) {
//   const response = await fetch('/zoom', {
//     method: 'POST',
//     headers: {
//       'Content-type': 'application/json'
//     },
//     body: JSON.stringify({
//       direction: dir, 
//       time: qty,
//       speed: spd
//     })
//   })
//   return response.json()
// }

/* 
-------------------------------------------------------------------------------------------

NEW FUNCTIONS TO START AND END COMMANDS FOR LIVE MOVEMENT

-------------------------------------------------------------------------------------------
*/


function ptstart(direction) {
  pantilt(direction)
  .then((data) => {
    console.log(data)
  });
}

function ptend() {
  pantilt('stop')
  .then((data) => {
    console.log(data)
  });
}

/* Send direction through function to server */
async function pantilt(dir) {
  const response = await fetch('/pantilt', {
    method: 'POST',
    headers: {
      'Content-type': 'application/json'
    },
    body: JSON.stringify({
      direction: dir
    })
  })
  return response.json()
}

function zmstart(direction) {
  zoom(direction)
  .then((data) => {
    console.log(data)
  })
}

function zmend() {
  zoom('stop')
  .then((data) => {
    console.log(data)
  })
}

/* Send direction through function to server */
async function zoom(dir) {
  const response = await fetch('/zoom', {
    method: 'POST',
    headers: {
      'Content-type': 'application/json'
    },
    body: JSON.stringify({
      direction: dir
    })
  })
  return response.json()
}