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
      
      // A1セルの値を取得
      const cell = await sheet.getCell(0, 0); // A1セルを直接取得
      const cellValue = cell.value;
   
      // 取得したデータを送信
      await interaction.reply(`A1セルの内容: ${cellValue}`);
   
   
    

  } catch (error) {
          console.error('Error reading spreadsheet:', error);
      await interaction.reply('スプレッドシートの読み込みに失敗しました。');
  }
  },
};
