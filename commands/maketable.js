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

      const rowIndex = parseInt(interaction.options.getString('number'), 10);
      if (isNaN(rowIndex) || rowIndex < 1) {
        await interaction.reply("無効な行番号です。正しい数値を入力してください。");
        return;
      }

      // "main" シートのデータ取得
      const mainSheet = doc.sheetsByTitle['main'];
      const mainRows = await mainSheet.getRows();

      if (rowIndex > mainRows.length) {
        await interaction.reply("指定された行が存在しません。");
        return;
      }

      // V列（22番目）の値を取得
      const targetValue = mainRows[rowIndex - 1]._rawData[21]; 
      if (!targetValue) {
        await interaction.reply("指定された行のV列にデータがありません。");
        return;
      }

      // "information" シートのデータ取得
      const infoSheet = doc.sheetsByTitle['information'];
      const infoRows = await infoSheet.getRows();

      let matchedValue = null;
      for (const row of infoRows) {
        if (row._rawData[0] === targetValue) {
          matchedValue = row._rawData[1]; // 右のセルの値
          break;
        }
      }

      if (!matchedValue) {
        await interaction.reply("informationシートに対応するデータが見つかりませんでした。");
        return;
      }

      // S列（19番目）のデータ取得
      const sColumnValue = mainRows[rowIndex - 1]._rawData[18];

      let result;
      if (!sColumnValue) {
        if ( ( mainRows[rowIndex - 1]._rawData[9] == mainRows[rowIndex - 1]._rawData[13] ) && ( mainRows[rowIndex - 1]._rawData[13] == mainRows[rowIndex - 1]._rawData[17] ) )
        // S列が空白。通常送信
          {//ALL
        result = matchedValue;
await channnel.send(`\`\`\`
A5: ${}
A6: ${}
\`\`\``);
          }else{
            
          }//各表示
      } else {//CTC送信

        result = (jValue === rValue) ? jValue : nValue;
      }


    } catch (error) {
      console.error('Error processing spreadsheet:', error);
      await interaction.reply('スプレッドシートの処理中にエラーが発生しました。');
    }
  },
};
