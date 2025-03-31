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

      let SONGPACK = null;
      let SAMPLE = null;
      for (const row of infoRows) {
        if (row._rawData[0] === targetValue) {
          SONGPACK = row._rawData[1]; // 右のセルの値
          SONGPACK = row._rawData[2];
          break;
        }
      }

      if (!SONGPACK) {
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
await interaction.send(`\`\`\`
|CENTER:60|CENTER:40|CENTER:70|CENTER:70|CENTER:70|CENTER:100|CENTER:|c
|>|~Genre|>|>|>|>|DIGITAL ROCK|
|>|>|>|>|>|>|LEFT:~&size(20){${mainRows[rowIndex - 1]._rawData[0]}};|
|>|~Composer|>|>|Supa7onyz|~Illust|人間蛋|
|>|~BPM|>|>|125|>|&attachref(./Awaken_In_Ruins_jacket.webp,nolink,250x250);|
|>|~Difficulty|BGCOLOR(#40cafd):&color(white){''[DET]''};|BGCOLOR(#ff6b6c):&color(white){''[IVD]''};|BGCOLOR(#e988ff):&color(white){''[MSV]''};|>|~|
|>|~Level|&color(#40cafd){''1''};|&color(#ff6b6c){''6''};|&color(#e988ff){''10''};|>|~|
|>|~Chart Constant|&color(#40cafd){''1.0''};|&color(#ff6b6c){''6.0''};|&color(#e988ff){''10.5''};|>|~|
|>|~Notes|&color(#40cafd){''279''};|&color(#ff6b6c){''362''};|&color(#e988ff){''592''};|>|~|
|~Chart&br;Designer|BGCOLOR(silver):&color(white){''[ALL]''};|>|>|AxEradaS|>|~|
|>|~Length|>|>|2:16|>|~|
|>|~Song Pack|>|>|[[${SONGPACK}]]|>|~|
|>|~UpdateVersion|>|>|ver.1.0(2022/12/8)|>|~|
|>|~解禁方法|>|>|${SAMPLE}|>|~|
\`\`\``);
          }else{
            
          }//各表示
      } else {//CTC送信

      }


    } catch (error) {
      console.error('Error processing spreadsheet:', error);
      await interaction.reply('スプレッドシートの処理中にエラーが発生しました。');
    }
  },
};
