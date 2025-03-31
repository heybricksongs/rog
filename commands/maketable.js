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
|>|~Genre|>|>|>|>|>|RAPID HARDCORE|
|>|>|>|>|>|>|>|LEFT:~&size(20){零號車輛};|
|>|~Composer|>|>|>|seatrus|~Illust|2Al4wU4|
|>|~BPM|>|>|>|240|>|&attachref(./%3F%3F%3F%3F_jacket (2).webp,nolink,250x250);|
|>|~Difficulty|BGCOLOR(#40cafd):&color(white){''[DET]''};|BGCOLOR(#ff6b6c):&color(white){''[IVD]''};|BGCOLOR(#e988ff):&color(white){''[MSV]''};|BGCOLOR(silver):&color(white){''[CTC]''};|>|~|
|>|~Level|&color(#40cafd){''4''};|&color(#ff6b6c){''11''};|&color(#e988ff){''15''};|&color(silver){''暴''};|>|~|
|>|~Level|&color(#40cafd){''4.0''};|&color(#ff6b6c){''11.0''};|&color(#e988ff){''15.1''};|&color(silver){''-''};|>|~|
|>|~Notes|&color(#40cafd){''788''};|&color(#ff6b6c){''1179''};|&color(#e988ff){''1496''};|&color(silver){''2024''};|>|~|
|~Chart&br;Designer|BGCOLOR(#40cafd):&color(white){''[DET]''};|>|>|>|再瞬【無】|>|~|
|~|BGCOLOR(#ff6b6c):&color(white){''[IVD]''};|>|>|>|再瞬【散】|>|~|
|~|BGCOLOR(#e988ff):&color(white){''[MSV]''};|>|>|>|再瞬【零】|>|~|
|~|BGCOLOR(silver):&color(white){''[CTC]''};|>|>|>|&#9608;&#9608;&#9608;&#9608;&#9608;&#9608;【混沌】((AXERA))|>|~|
|>|~Length|>|>|>|2:21|>|~|
|>|~Song Pack|>|>|>|[[Chapter2:&color(#1A92BB){ナイトホーク};>アルバム順#NIGHTHAWK]]|>|~|
|>|~UpdateVersion|>|>|>|ver.1.0(2022/12/8)|>|~|
|>|~|BGCOLOR(silver):&color(white){''[CTC]''};|>|>|ver.2.3.41(2024/04/01)|>|~|
|>|~解禁方法|>|>|>|>|>|Chapter2の探索レベルが3に到達/データ粒子&color(darkorange){15000};と交換|
\`\`\``);
      }


    } catch (error) {
      console.error('Error processing spreadsheet:', error);
      await interaction.reply('スプレッドシートの処理中にエラーが発生しました。');
    }
  },
};
