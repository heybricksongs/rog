const fs = require("fs");
const path = require("path");
const {REST, Routes,Client, Collection,GatewayIntentBits,ActivityType} = require("discord.js");
const clientId = "1354702943080812685";
const guildId = "1121016664130080894";
const token = './api-key.json';
       
       
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
  
});



//準備
const loadCommands = require('./command-regist.js');
loadCommands();
console.log("コマンド更新完了");
//コマンド更新

const { GoogleSpreadsheet } = require('google-spreadsheet');
// APIキーを読み込む
const API_KEY_JSON = './api-key.json';
const CREDS = require(API_KEY_JSON);
// 読み書きしたいスプシのIDを「xxxxx」に書く
const doc = new GoogleSpreadsheet('17cZ63khqX81K0bQ98qSJpwWH_0aTgy5hzjrvp-CRemM');


//ここから

client.on("messageCreate", message =>{
  if (message.content === "hello."){
    message.channel.send(`hello! ${message.author}`)
  }
})

client.on("interactionCreate", async (interaction) => {
  // スラッシュコマンドの場合に処理を実行
console.log("コマンド呼び出し");
  if (!interaction.isChatInputCommand()) return;

  const command = client.commands.get(interaction.commandName);

  if (!command) {
    return interaction.reply("このコマンドは存在しません。");
  }

  try {
    await command.execute(interaction);
  } catch (error) {
    console.error(error);
    await interaction.reply({
      content: "コマンドの実行中にエラーが発生しました。",
      ephemeral: true,
    });
  }
});

client.on("ready", () => {
  console.log("Bot準備完了");
  client.user.setActivity({ name: "Paradigm:Reboot", type: ActivityType.Playing });
});


//ここまで

client.login(process.env.DISCORD_BOT_TOKEN);