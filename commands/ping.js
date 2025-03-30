// 例: ping.js
module.exports = {
  data: {
    name: 'ping',
    description: 'Pingを送ります',
  },
  async execute(interaction) {
    try {
      console.log("ping実行");
      await interaction.reply('Pong!');
    } catch (error) {
      console.log("ping実行エラー");
      console.error('Error occurred while executing command:', error);
      await interaction.reply('Sorry, an error occurred.');
    }
  },
};
