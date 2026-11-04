'use strict'

import { resolve } from 'path'
import { SlashCommandBuilder, EmbedBuilder, MessageFlags } from 'discord.js'
import moment from 'moment'

import client from '../client.js'
import probe from '../utilites/probe.js'
import getCommands from '../utilites/commands.js'

/** @abstract -- provide information for using this software */

const cmdsdir = resolve('src/commands')
const sysinfo = await probe()

const fields = {}
const name = `help`
const description = `print information about this bot, and some basics on how to use it`

export default {
  data: new SlashCommandBuilder().setName(name).setDescription(description),
  async execute(interaction) {
    try {
      let commands = await getCommands(cmdsdir)
      let embed = new EmbedBuilder().setTitle(name).setDescription(description).setColor('Yellow')
      for (const cmd of commands.commands) {
        fields[cmd.name] = {
          name: `\`/${cmd.name}\``,
          value: cmd.description,
          inline: false,
        }
        embed.addFields(fields[cmd.name])
      }

      await interaction.reply({
        embeds: [embed],
        flags: MessageFlags.Ephemeral,
      })
    } catch (error) {
      console.log(`oops! error with the ${name} command`, error)
    }
  },
}
