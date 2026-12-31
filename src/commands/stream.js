'use strict'

/** @abstract - */

import 'dotenv/config'
import { SlashCommandBuilder, EmbedBuilder } from 'discord.js'
import { stringToColor } from '../utilites/helpers.js'

const name = 'stream'
const description = 'ya streamin\' or wah'

const color = stringToColor(`${name}+${description}`)

const embed = new EmbedBuilder()
  .setTitle(name)
  .setDescription(description)
  .setColor(color)

// todo: process possible arguments from discord

// structure: a command with two subcommands each take their own arguments
// movies will only need the imdb slug obtained from omdb
// series will need season and episode, when either are
// omitted the first is assumed

// ex: /stream movie query="tt12345678"
//     /stream movie query="lord of the rings return of the king"
//     /stream tv query="survivor" season="12" episode="8"

// exports the slash command as 'data'
// exports the methods used as 'execute'

try {

  // ... 

} catch (error) {
  throw new Error(error)
}

export default {
  data: new SlashCommandBuilder()
    .setName(name)
    .setDescription(description),
  async execute(interaction) {

    await interaction.deferReply()

    try {
      embed,
      await interaction.reply({
        embeds: [embed],
        flags: '',
      })
    } catch (error) {
      console.log(`[discord] OOPS! Error with "${name}" command.`, error)
      return error
    }
  },
}
