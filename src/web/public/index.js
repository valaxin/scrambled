(async () => {

  'use strict'

  const canvas = document.getElementById('canvas')

  // connect the websocket to localhost
  const socket = io('http://localhost:3000') 

  // handle socket events
  socket.on('canvas-gif', data => {
    
    // create image element
    const imageElement = document.createElement('img')
    imageElement.src = data.source
    imageElement.dataset.timeout = data.timeout || 10000

    // set a timeout for the element...
    const imageTimeout = setTimeout(() => {
      console.log(`timeout of ${data.timeout}ms has finished`)
      imageElement.remove()
    }, data.timeout)

    canvas.appendChild(imageElement)

  })

})()