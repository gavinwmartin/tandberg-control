async function preset(method, label) {
  const response = await fetch('/preset', {
    method: 'POST',
    headers: {
      'Content-type': 'application/json'
    },
    body: JSON.stringify({
      preset: method, 
      name: label
    })
  })
  return response.json()
}

function run(method, label) {
  preset(method, label)
  .then((data) => {
    document.getElementById('current').innerText = data.current
  });
}