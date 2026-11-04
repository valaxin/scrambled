'use strict'

import { SlashCommandBuilder, EmbedBuilder, MessageFlags } from 'discord.js'

/** @abstract -- provide information for using this software */

const name = `retro`
const description = `nothing`

export default {
  data: new SlashCommandBuilder().setName(name).setDescription(description),
  async execute(interaction) {
    try {
      let fields = {}
      let embed = new EmbedBuilder().setTitle(name).setDescription(description).setColor('Yellow')

      fields.about = {
        name: name,
        value: description,
        inline: false,
      }

      embed.addFields(fields.about)

      await interaction.reply({
        embeds: [embed],
        flags: MessageFlags.Ephemeral,
      })
    } catch (error) {
      console.log(`oops! error with the ${name} command`, error)
    }
  },
}
