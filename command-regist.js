const fs = require("fs");
const path = require("path");
const { REST, Routes } = require("discord.js");
console.log("コマンド更新0");
const commands = [];
const foldersPath = path.join(process.cwd(), "commands");
const commandFiles = fs
  .readdirSync(foldersPath)
  .filter((file) => file.endsWith(".js"));  // サブフォルダは無視して.jsファイルのみ対象
  console.log("コマンド更新1");
module.exports = async () => {
  console.log("コマンド更新1.5");
  for (const file of commandFiles) {
    console.log("コマンド更新2");
    const filePath = path.join(foldersPath, file);
    const module = require(filePath);
    commands.push(module.data.toJSON());
  }
  
  console.log("コマンド更新${commands.length}つ");

  const rest = new REST().setToken(process.env.DISCORD_BOT_TOKEN);

  try {
    console.log(
      `[INIT]${commands.length}つのスラッシュコマンドを更新します。`
    );

    const data = await rest.put(
      Routes.applicationCommands(process.env.APPLICATION_ID),
      { body: commands }
    );

    const dataGuild = await rest.put(
      Routes.applicationCommands(process.env.APPLICATION_ID),
      { body: commands }
    );

    console.log(
      `[INIT] ${commands.length}つのスラッシュコマンドを更新しました。`
    );
  } catch (error) {
    console.error(error);
  }
};
