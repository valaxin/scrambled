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

const io = new Server(server)

app.use(logger('dev'))
app.use(express.json())
app.use(express.static('public'))
app.set('io', io)
app.set('trust proxy', true)
app.set('view engine', 'pug')
app.set('views', resolve('./src/web/views'))

app.use(express.static(resolve('./src/web/public')))

io.on('connection', (socket) => {
  console.log('Client connected')
  socket.on('disconnect', () => console.log('Client disconnected'))
})

// basic routes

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

// api routes

app.post('/gif', async (req, res) => {
  try {

    // a little validation
    // ...
    // are the keys we want present?
    // are they the right types? <source:string> <timeout:number>
    // is timeout below zero?
    if (req.body) {
      if (Object.keys(req.body).includes('source' && 'timeout')) {
        if (typeof req.body.source == 'string' && typeof req.body.timeout == 'number') {
          if (req.body.timeout < 0) {
            // ...
            req.body.timeout = 1000
          }
        
          // send event to ALL clients
          io.emit('canvas-gif', { source: req.body.source, timeout: req.body.timeout })
        }
      }
    }

    // ... 
    console.log('emitting canvas event...')
    res.send(200)
  } catch (err) {
    console.error(err)
    res.send(500)
  }
})

io.on('pong', (e) => {
  io.emit('ping')
})

server.listen(process.env.SERVER_PORT, (err) => {
  if (err) {
    console.error(err)
  } else {
    console.log(`[express] listeneing on http://${process.env.HOSTNAME}:${process.env.SERVER_PORT}/`)
  }
})
