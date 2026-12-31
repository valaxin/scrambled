#!/usr/bin node

'use strict'

import 'dotenv/config'
import * as url from 'url'
import { readdir } from 'fs/promises'
import path, { resolve } from 'path'
import { Client, Collection, GatewayIntentBits } from 'discord.js'
import getCommands from './utilites/commands.js'
import connect from './database/connect.js'
import cronjob from './utilites/cronjob.js'
import { registerCalendarSync } from './utilites/sync-calendar.js'

/**
 * provide an IIFE responsible for starting a connection to discord's API.
 * - [1] define our intents
 * - define our commands
 * - define our events
 * - make the db connection
 * - make the discord connection
 * - start cron engine
 * returns a client object
 */

const setupCommands = async (input, output) => {}


export default (async () => {
  try {
    
    const __dirname = url.fileURLToPath(new URL('.', import.meta.url))
    const commands = await getCommands(resolve(__dirname, 'commands'))
    
    const client = new Client({ intents: [GatewayIntentBits.Guilds] })
    
    client.commands = new Collection()

    for (const command of commands.files) {
      if ('data' in command && 'execute' in command) {
        client.commands.set(command.data.name, command)
        console.log(`[discord] "/${command.data.name}" ok!`)
      } else {
        console.warn(`[discord] The command is missing a required "data" or "execute" property.`)
        continue
      }
    }

    // object and a connection to mongodb
    const db = {}
    process.env.NODE_ENV === 'dev'
      ? db.connection = await connect('dev') 
      : db.connection = await connect()


    // define a directory that holds our event handlers
    const eventsPath = resolve(__dirname, 'events')
    const eventsContent = await readdir(eventsPath)
    const eventsFiles = eventsContent.filter((file) => file.endsWith('.js'))

    // each script within folder...
    for (const file of eventsFiles) {
      const filePath = resolve(eventsPath, file)
      const module = await import(filePath)
      const event = module.default
      // on or once // give name and callback, spread args into methods...
      if (event.once) {
        client.once(event.name, (...args) => event.execute(...args))
      } else {
        client.on(event.name, (...args) => event.execute(...args))
      }
    }

    // login to discord
    client.login(process.env.WUMPUS_TOKEN)

    // ...
    // ...
    // * * * * * = every minute
    const jobname = 'every minute'
    const jobs = [
      registerCalendarSync(client, cronjob, '*/15 * * * *'), // <- cal job every 15 minutes
      await cronjob(
        true,
        jobname,
        client,
        '* * * * *',
        async () => {
          console.log(`[cronjob] [${Date.now()}] >> ${jobname}`)
        },
        false,
      ),
      // await cronjob(
      //   true,
      //   'another-job',
      //   client,
      //   '1/5 * * * *',
      //   async () => {
      //     console.log(`[cronjob] [${Date.now()}] >> 'another_job'`)
      //   },
      //   false,
      // ),
    ]

    // return the discord client
    return client
  } catch (error) {
    return error
  }
})()
