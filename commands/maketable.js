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
    .setDescription("表を作成"),
  
  

  async execute(interaction) {
 try {
    // スプシ読み込み
    // useServiceAccountAuthはv4.1.1だと使えなかったのでv3.3.0にダウングレードしました
    await doc.useServiceAccountAuth(CREDS);
    await doc.loadInfo();
    // シート名を配列に指定
    const sheet = doc.sheetsByTitle['main'];
    

  } catch (error) {
    console.error('Error recording message:', error);
  }
  },
};
