const { SlashCommandBuilder } = require("discord.js");
const { GoogleSpreadsheet } = require("google-spreadsheet");
const API_KEY_JSON = "/app/api-key.json";
const CREDS = require(API_KEY_JSON);
const doc = new GoogleSpreadsheet(
  "17cZ63khqX81K0bQ98qSJpwWH_0aTgy5hzjrvp-CRemM"
);

module.exports = {
  data: new SlashCommandBuilder()
    .setName("maketable")
    .setDescription("表を作成")
    .addStringOption(option => option
      .setName('number')
      .setDescription('出力させたい曲の行番号を指定')
      .setRequired(true)
    ),

  async execute(interaction) {
    try {
      // スプレッドシートの認証と読み込み
      await doc.useServiceAccountAuth(CREDS);
      await doc.loadInfo();
      
      // シート名を指定
      const sheet = doc.sheetsByTitle['main'];
      
      // シートのすべての行を取得
      const rows = await sheet.getRows();

      // A5セルとA6セルの値を取得（5行目と6行目 -> インデックスは4, 5）
      if (rows.length >= 6) {
        const cellValueA5 = rows[4]._rawData[0]; // A5セルの値
        const cellValueA6 = rows[5]._rawData[0]; // A6セルの値
        
        const channel = interaction.channel;
        await channel.send(`
        \`\`\`
        A5: ${cellValueA5}
        A6: ${cellValueA6}
        \`\`\`
                          `);
      } else {
        await interaction.channel.send("データが見つかりませんでした。");
      }
      
    } catch (error) {
      console.error('Error reading spreadsheet:', error);
      await interaction.channel.send('スプレッドシートの読み込みに失敗しました。');
    }
  },
};
