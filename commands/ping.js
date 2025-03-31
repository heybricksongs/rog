// ping.js
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('sheet')
    .setDescription('スプレッドシートのリンクを返します'),
  async execute(interaction) {
    await interaction.reply('https://docs.google.com/spreadsheets/d/17cZ63khqX81K0bQ98qSJpwWH_0aTgy5hzjrvp-CRemM');
  },
};

