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

client.on("ready", () => {
  console.log("Bot準備完了！");
  client.user.setActivity({ name: "Paradigm:Reboot", type: ActivityType.Playing });
});

//準備

const commands = [];
const commandFiles = fs.readdirSync('./commands').filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
	const command = require(`./commands/${file}`);
	commands.push(command.data.toJSON());
}

const rest = new REST({ version: '10' }).setToken(token);

(async () => {
	try {
		console.log(`${commands.length} 個のアプリケーションコマンドを登録します。`);

		const data = await rest.put(
			Routes.applicationGuildCommands(clientId, guildId),
			{ body: commands },
		);

		console.log(`${data.length} 個のアプリケーションコマンドを登録しました。`);
	} catch (error) {
		console.error(error);
	}
})();


//コマンドフォルダ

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

//ここまで

client.login(process.env.DISCORD_BOT_TOKEN);