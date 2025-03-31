const fs = require("fs");
const path = require("path");
const {
  REST,
  Routes,
  Client,
  Collection,
  Events,
  GatewayIntentBits,
  ActivityType,
} = require("discord.js");
const clientId = "1354702943080812685";
const guildId = "1121016664130080894";
const token = "./api-key.json";
const { GoogleSpreadsheet } = require("google-spreadsheet");
const API_KEY_JSON = "./api-key.json";
const CREDS = require(API_KEY_JSON);
const doc = new GoogleSpreadsheet(
  "17cZ63khqX81K0bQ98qSJpwWH_0aTgy5hzjrvp-CRemM"
);

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});
client.commands = new Collection();

//ここまで準備

//コマンド更新


const loadCommands = require("./command-regist.js");
loadCommands();
console.log("コマンド更新完了");



//ここからclient.on

client.on("messageCreate", (message) => {
  if (message.content === "hello.") {
    message.channel.send(`hello! ${message.author}`);
  }
});




const categoryFoldersPath = path.join(process.cwd(), "commands");
const commandFolders = fs.readdirSync(categoryFoldersPath);

for (const folder of commandFolders) {
  const commandsPath = path.join(categoryFoldersPath, folder);
  const commandFiles = fs.readdirSync(commandsPath).filter((file) => file.endsWith(".js"));
  
  for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    import(filePath).then((module) => {
      client.commands.set(module.data.name, module);
    });
  }
}


const categoryFoldersPath = path.join(process.cwd(), "commands");
const commandFolders = fs
  .readdirSync(categoryFoldersPath)
  .filter((file) => file.endsWith(".js")); 

module.exports = async () => {
  for (const file of commandFiles) {
    const filePath = path.join(foldersPath, file);
    const module = require(filePath);
    commands.push(module.data);
  }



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
  client.user.setActivity({
    name: "Paradigm:Reboot",
    type: ActivityType.Playing,
  });
});

//ここからログイン

client.login(process.env.DISCORD_BOT_TOKEN);
