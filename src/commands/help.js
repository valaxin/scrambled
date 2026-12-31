'use strict'

import { resolve } from 'path'
import { SlashCommandBuilder, EmbedBuilder, MessageFlags } from 'discord.js'
import moment from 'moment'

// import client from '../client.js'
import probe from '../utilites/probe.js'
import getCommands from '../utilites/commands.js'

const cmdsdir = resolve('src/commands')
const sysinfo = await probe()

const fields = {}
const name = `help`
const description = `print information about this bot, and some basics on how to use it`

export default {
  data: new SlashCommandBuilder().setName(name).setDescription(description),
  async execute(interaction) {
    await interaction.deferReply()

    try {
      // get the authority of the user from userID ?
      const user = {
        id: interaction.user.id,
        name: `${interaction.user.username} (${interaction.member.nickname})`,
        isOwner: interaction.member.guild.ownerId === interaction.user.id,
      }

      // collect commands
      const commands = await getCommands(cmdsdir)
      const embed = new EmbedBuilder().setTitle(name).setDescription(description).setColor('Yellow')
      for (const command of commands.commands) {
        fields[command.name] = {
          name: `\`/${command.name}\``,
          value: command.description,
          inline: false,
        }
        // add to embed
        embed.addFields(fields[command.name])
      }

      // is the owner here?
      if (user.isOwner) {
        console.log({ sysinfo })
      }

      await interaction.editReply({
        embeds: [embed],
        flags: MessageFlags.Ephemeral,
      })
    } catch (error) {
      console.error(`[discord] oops! error with the ${name} command`, error)
      await interaction.editReply({
        content: `/${name} has failed...\n${error.message}`,
      })
    }
  },
}
