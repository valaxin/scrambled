'use strict'

import 'dotenv/config'
import { SlashCommandBuilder, EmbedBuilder } from 'discord.js'

const name = 'gif'
const description = 'send an image to localhost canvas'

const data = new SlashCommandBuilder()
  .setName(name)
  .setDescription(description)
  .addStringOption((o) =>
    o
      .setName('source')
      .setDescription('The GIF URL to send')
      .setRequired(true)
  )

export default {
  data,

  async execute(interaction) {
    await interaction.deferReply()

    try {
      const source = interaction.options.getString('source')

      const endpoint = `http://${process.env.HOSTNAME}:${process.env.SERVER_PORT}/gif`

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          source,
          timeout: 10200, // defaults
        }),
      })

      if (!response.ok) {
        throw new Error(
          `HTTP ${response.status}: ${await response.text()}`
        )
      }

      const result = await response.json()

      const embed = new EmbedBuilder()
        .setTitle(name)
        .setDescription('GIF successfully sent to canvas.')
        .setColor(0x2ecc71)

      await interaction.editReply({
        embeds: [embed],
      })

      console.log({ endpoint, result })

    } catch (error) {
      console.error(`[discord] error with ${name} command:`, error)

      console.log(error)

      await interaction.editReply({
        content: `Failed to send GIF: ${error.message}`,
      })
    }
  },
}