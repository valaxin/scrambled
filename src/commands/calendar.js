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
    await interaction.deferReply()
    try {
      embed,
      await interaction.editReply({
        embeds: [embed],
        flags: '',
      })
    } catch (error) {
      await interaction.editReply({
        content: `${name} slash command has failed: ${error.message}`
      })
      return error
    }
  },
}
