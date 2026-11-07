'use strict'

/** @abstract - */

import 'dotenv/config'
import { SlashCommandBuilder, EmbedBuilder } from 'discord.js'
import { stringToColor } from '../utilites/helpers.js'

const name = 'cal'
const description = 'calendar command'

const color = stringToColor(`${name}+${description}`)
const embed = new EmbedBuilder()
  .setTitle(name)
  .setDescription(description)
  .setColor(color)

export default {
  data: new SlashCommandBuilder()
    .setName(name)
    .setDescription(description),
  async execute(interaction) {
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
