async function preset(method) {
  const response = await fetch('/preset', {
    method: 'POST',
    headers: {
      'Content-type': 'application/json'
    },
    body: JSON.stringify({preset: method})
  })
  return response.json()
}

function run(method) {
  preset(method)
  .then((data) => {
    console.log(data); // JSON data parsed by `data.json()` call
  });
}