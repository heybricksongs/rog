// ping.js
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Pingsend!'),
  async execute(interaction) {
    await interaction.reply('Pong!');
  },
};

