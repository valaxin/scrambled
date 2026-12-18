import 'dotenv/config'
import mongoose from 'mongoose'

// define data constants remote db
const atlas = {
  protocol: 'mongodb+srv://',
  user: `${process.env.DB_USER}:${process.env.DB_PASS}`,
  address: `@${process.env.DB_ADDRESS}`,
}

// connect
export default async function connect(useRemote) {
  console.log(encodeURI(`${atlas.protocol}${atlas.user}${atlas.address}`))
  try {
    if (useRemote) {
      await mongoose.connect(encodeURI(`${atlas.protocol}${atlas.user}${atlas.address}`), {})
      console.log(`[mongodb] logged into "${process.env.DB_ADDRESS.split('/')[0]}" as "${process.env.DB_USER}"`)
    } else {
      await mongoose.connect(encodeURI(process.env.MONGO_URL), {})
      console.log(
        `[mongodb] logged into "${process.env.MONGO_DATABASE}:${process.env.MONGO_PORT}" as "${process.env.MONGO_USER}"`,
      )
    }
  } catch (err) {
    console.error('[mongodb] inital connect error:', err.message)
    return false
  }
}

// other handlers
mongoose.connection.on('disconnected', () => console.log('[mongodb] disconnected'))
mongoose.connection.on('error', (err) => console.error('[mongodb] error:', err))
