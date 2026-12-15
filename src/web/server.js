import dotenv from 'dotenv'
import express from 'express'
import { resolve } from 'path'
import { connect } from 'mongoose'
import { Server } from 'socket.io'
import logger from 'morgan'
import * as locals from './public/manifest.json' with { type: 'json' }
import { createServer } from 'http'

console.log(Object.keys(locals))

dotenv.config({ path: '.env' })

// try {
//   connect(process.env.MONGO_URL)
// } catch (err) {
//   console.error(err)
// }

const app = express()
const server = createServer(app)

const io = new Server(server);

app.use(logger('dev'))
app.use(express.json())
app.use(express.static('public'))
app.set('io', io)
app.set('trust proxy', true)
app.set('view engine', 'pug')
app.set('views', resolve('./src/web/views'))

app.use(express.static(resolve('./src/web/public')))

io.on("connection", (socket) => {
  console.log("Client connected");
  socket.on("disconnect", () => console.log("Client disconnected"));
});


app.get('/', async (req, res) => {
  try {
    res.render('index')
  } catch (err) {
    res.status(500).send(err)
  }
})

app.get('/internals', async (req, res) => {
  try {
    res.json(locals)
  } catch (err) {
    res.status(500).send(err)
  }
})

server.listen(process.env.SERVER_PORT, (err) => {
  if (err) {
    console.error(err)
  } else {
    console.log(`[express] listeneing on http://${process.env.HOSTNAME}:${process.env.SERVER_PORT}/`)
  }
})
