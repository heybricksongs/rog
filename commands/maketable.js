const { SlashCommandBuilder } = require("discord.js");
const { GoogleSpreadsheet } = require("google-spreadsheet");
const API_KEY_JSON = "./api-key.json";
const CREDS = require(API_KEY_JSON);
const doc = new GoogleSpreadsheet(
  "17cZ63khqX81K0bQ98qSJpwWH_0aTgy5hzjrvp-CRemM"
);

module.exports = {
  data: new SlashCommandBuilder()
    .setName("maketable")
    .setDescription("表を作成"),
  
  

  async execute(interaction) {
    const arr = [
      "SSR 金のじゃがいも",
      "SR 銀のじゃがいも",
      "R 銅のじゃがいも",
      "N ただのじゃがいも",
    ];
    const weight = [2, 4, 8, 16];
    let result = "";

    let totalWeight = weight.reduce((sum, w) => sum + w, 0);
    let random = Math.floor(Math.random() * totalWeight);

    for (let i = 0; i < weight.length; i++) {
      if (random < weight[i]) {
        result = arr[i];
        break;
      } else {
        random -= weight[i];
      }
    }

    await interaction.reply(`${result} が当選しました！`);
  },
};
