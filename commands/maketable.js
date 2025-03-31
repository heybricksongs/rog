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
          SAMPLE = row._rawData[2];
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
            console.log();
await interaction.send(`\`\`\`
|CENTER:60|CENTER:40|CENTER:70|CENTER:70|CENTER:70|CENTER:100|CENTER:|c
|>|~Genre|>|>|>|>|${mainRows[rowIndex - 1]._rawData[2]}};|
|>|>|>|>|>|>|LEFT:~&size(20){${mainRows[rowIndex - 1]._rawData[0]}};|
|>|~Composer|>|>|${mainRows[rowIndex - 1]._rawData[1]}};|~Illust|${mainRows[rowIndex - 1]._rawData[4]}};|
|>|~BPM|>|>|${mainRows[rowIndex - 1]._rawData[3]}};|>|&attachref(,,250x250);|
|>|~Difficulty|BGCOLOR(#40cafd):&color(white){''[DET]''};|BGCOLOR(#ff6b6c):&color(white){''[IVD]''};|BGCOLOR(#e988ff):&color(white){''[MSV]''};|>|~|
|>|~Level|&color(#40cafd){''${mainRows[rowIndex - 1]._rawData[6]}};''};|&color(#ff6b6c){''${mainRows[rowIndex - 1]._rawData[10]}};''};|&color(#e988ff){''${mainRows[rowIndex - 1]._rawData[14]}};''};|>|~|
|>|~Chart Constant|&color(#40cafd){''${mainRows[rowIndex - 1]._rawData[7]}};''};|&color(#ff6b6c){''${mainRows[rowIndex - 1]._rawData[11]}};''};|&color(#e988ff){''${mainRows[rowIndex - 1]._rawData[15]}};''};|>|~|
|>|~Notes|&color(#40cafd){''${mainRows[rowIndex - 1]._rawData[8]}};''};|&color(#ff6b6c){''${mainRows[rowIndex - 1]._rawData[12]}};''};|&color(#e988ff){''${mainRows[rowIndex - 1]._rawData[16]}};''};|>|~|
|~Chart&br;Designer|BGCOLOR(silver):&color(white){''[ALL]''};|>|>|${mainRows[rowIndex - 1]._rawData[9]}};|>|~|
|>|~Length|>|>|${mainRows[rowIndex - 1]._rawData[5]}};|>|~|
|>|~Song Pack|>|>|[[${SONGPACK}]]|>|~|
|>|~UpdateVersion|>|>|${mainRows[rowIndex - 1]._rawData[22]}};|>|~|
|>|~解禁方法|>|>|${SAMPLE}|>|~|
\`\`\``);
          }else{
await interaction.send(`\`\`\`
|CENTER:60|CENTER:40|CENTER:70|CENTER:70|CENTER:70|CENTER:100|CENTER:|c
|>|~Genre|>|>|>|>|${mainRows[rowIndex - 1]._rawData[2]}};|
|>|>|>|>|>|>|LEFT:~&size(20){${mainRows[rowIndex - 1]._rawData[0]}};|
|>|~Composer|>|>|${mainRows[rowIndex - 1]._rawData[1]}};|~Illust|${mainRows[rowIndex - 1]._rawData[4]}};|
|>|~BPM|>|>|${mainRows[rowIndex - 1]._rawData[3]}};|>|&attachref(,,250x250);|
|>|~Difficulty|BGCOLOR(#40cafd):&color(white){''[DET]''};|BGCOLOR(#ff6b6c):&color(white){''[IVD]''};|BGCOLOR(#e988ff):&color(white){''[MSV]''};|>|~|
|>|~Level|&color(#40cafd){''${mainRows[rowIndex - 1]._rawData[6]}};''};|&color(#ff6b6c){''${mainRows[rowIndex - 1]._rawData[10]}};''};|&color(#e988ff){''${mainRows[rowIndex - 1]._rawData[14]}};''};|>|~|
|>|~Chart Constant|&color(#40cafd){''${mainRows[rowIndex - 1]._rawData[7]}};''};|&color(#ff6b6c){''${mainRows[rowIndex - 1]._rawData[11]}};''};|&color(#e988ff){''${mainRows[rowIndex - 1]._rawData[15]}};''};|>|~|
|>|~Notes|&color(#40cafd){''${mainRows[rowIndex - 1]._rawData[8]}};''};|&color(#ff6b6c){''${mainRows[rowIndex - 1]._rawData[12]}};''};|&color(#e988ff){''${mainRows[rowIndex - 1]._rawData[16]}};''};|>|~|
|~Chart&br;Designer|BGCOLOR(#40cafd):&color(white){''[DET]''};|>|>|${mainRows[rowIndex - 1]._rawData[9]}};|>|~|
|~|BGCOLOR(#ff6b6c):&color(white){''[IVD]''};|>|>|${mainRows[rowIndex - 1]._rawData[13]}};|>|~|
|~|BGCOLOR(#e988ff):&color(white){''[MSV]''};|>|>|${mainRows[rowIndex - 1]._rawData[17]}};|>|~|
|>|~Length|>|>|${mainRows[rowIndex - 1]._rawData[5]}};|>|~|
|>|~Song Pack|>|>|[[${SONGPACK}]]|>|~|
|>|~UpdateVersion|>|>|${mainRows[rowIndex - 1]._rawData[22]}};|>|~|
|>|~解禁方法|>|>|${SAMPLE}|>|~|
\`\`\``);
            
          }//各表示
      } else {//CTC送信
await interaction.send(`\`\`\`
|CENTER:60|CENTER:40|CENTER:52.5|CENTER:52.5|CENTER:52.5|CENTER:52.5|CENTER:100|CENTER:|c
|>|~Genre|>|>|>|>|>|${mainRows[rowIndex - 1]._rawData[2]}};|
|>|>|>|>|>|>|>|LEFT:~&size(20){${mainRows[rowIndex - 1]._rawData[0]}};};|
|>|~Composer|>|>|>|${mainRows[rowIndex - 1]._rawData[1]}};|~Illust|${mainRows[rowIndex - 1]._rawData[4]}};|
|>|~BPM|>|>|>|${mainRows[rowIndex - 1]._rawData[3]}};|>|&attachref(,,250x250);|
|>|~Difficulty|BGCOLOR(#40cafd):&color(white){''[DET]''};|BGCOLOR(#ff6b6c):&color(white){''[IVD]''};|BGCOLOR(#e988ff):&color(white){''[MSV]''};|BGCOLOR(silver):&color(white){''[CTC]''};|>|~|
|>|~Level|&color(#40cafd){''${mainRows[rowIndex - 1]._rawData[6]}};''};|&color(#ff6b6c){''${mainRows[rowIndex - 1]._rawData[10]}};''};|&color(#e988ff){''${mainRows[rowIndex - 1]._rawData[14]}};''};|&color(silver){''${mainRows[rowIndex - 1]._rawData[18]}};''};|>|~|
|>|~Chart Constant|&color(#40cafd){''${mainRows[rowIndex - 1]._rawData[7]}};''};|&color(#ff6b6c){''${mainRows[rowIndex - 1]._rawData[11]}};''};|&color(#e988ff){''${mainRows[rowIndex - 1]._rawData[15]}};''};|&color(silver){''-''};|>|~|
|>|~Notes|&color(#40cafd){''${mainRows[rowIndex - 1]._rawData[8]}};''};|&color(#ff6b6c){''${mainRows[rowIndex - 1]._rawData[12]}};''};|&color(#e988ff){''${mainRows[rowIndex - 1]._rawData[16]}};''};|&color(silver){''${mainRows[rowIndex - 1]._rawData[19]}};''};|>|~|
|~Chart&br;Designer|BGCOLOR(#40cafd):&color(white){''[DET]''};|>|>|>|${mainRows[rowIndex - 1]._rawData[9]}};|>|~|
|~|BGCOLOR(#ff6b6c):&color(white){''[IVD]''};|>|>|>|${mainRows[rowIndex - 1]._rawData[13]}};|>|~|
|~|BGCOLOR(#e988ff):&color(white){''[MSV]''};|>|>|>|${mainRows[rowIndex - 1]._rawData[17]}};|>|~|
|~|BGCOLOR(silver):&color(white){''[CTC]''};|>|>|>|${mainRows[rowIndex - 1]._rawData[20]}};|>|~|
|>|~Length|>|>|>|${mainRows[rowIndex - 1]._rawData[5]}};|>|~|
|>|~Song Pack|>|>|>|[[${SONGPACK}]]|>|~|
|>|~UpdateVersion|>|>|>|${mainRows[rowIndex - 1]._rawData[22]}};|>|~|
|>|~|BGCOLOR(silver):&color(white){''[CTC]''};|>|>|${mainRows[rowIndex - 1]._rawData[22]}};|>|~|
|>|~解禁方法|>|>|>|>|>|${SAMPLE}|
\`\`\``);
      }


    } catch (error) {
      console.error('Error processing spreadsheet:', error);
      await interaction.reply('スプレッドシートの処理中にエラーが発生しました。');
    }
  },
};
