const fs = require("fs");
const path = require("path");
const { REST, Routes } = require("discord.js");

const commands = [];
const foldersPath = path.join(process.cwd(), "commands");
const commandFolders = fs.readdirSync(foldersPath);
module.exports = async () => {
  for (const folder of commandFolders) {
    const commandsPath = path.join(foldersPath, folder);
    const commandFiles = fs
      .readdirSync(commandsPath)
      .filter((file) => file.endsWith(".js"));
    for (const file of commandFiles) {
      const filePath = path.join(commandsPath, file);
      const module = require(filePath);
      commands.push(module.data.toJSON());
    }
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
