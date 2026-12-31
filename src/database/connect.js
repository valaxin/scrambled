'use strict'

import 'dotenv/config'
import mongoose from 'mongoose'

const atlas = {
  protocol: 'mongodb+srv://',
  user: `${process.env.DB_USER}:${process.env.DB_PASS}`,
  address: `@${process.env.DB_ADDRESS}`,
}

const connectRemoteSuccess = `[mongodb] logged into "${process.env.DB_ADDRESS.split('/')[0]}" as "${process.env.DB_USER}"`
const connectLocalSuccess = `[mongodb] logged into "${process.env.MONGO_DATABASE}:${process.env.MONGO_PORT}" as "${process.env.MONGO_USER}"`

export default async function connect(useRemote) {
  try {
    if (useRemote) {
      await mongoose.connect(encodeURI(`${atlas.protocol}${atlas.user}${atlas.address}`), {})
      console.log(connectRemoteSuccess)
    } else {
      await mongoose.connect(encodeURI(process.env.MONGO_URL), {})
      console.log(connectLocalSuccess)
    }
  } catch (error) {
    console.error('[mongodb] inital connection error:', error)
    return false
  }
}

// other handlers
mongoose.connection.on('disconnected', () => console.log('[mongodb] disconnected'))
mongoose.connection.on('error', (err) => console.error('[mongodb] error:', err))
