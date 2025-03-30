// 例: ping.js
module.exports = {
  data: {
    name: 'ping',
    description: 'Ping command',
  },
  execute(interaction) {
    interaction.reply('Pong!');
  },
};
