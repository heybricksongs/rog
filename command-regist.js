const fs = require("fs");
const path = require("path");
const { REST, Routes } = require("discord.js");

const commands = [];
const foldersPath = path.join(process.cwd(), "commands");
const commandFiles = fs
  .readdirSync(foldersPath)
  .filter((file) => file.endsWith(".js")); 

module.exports = async () => {
  for (const file of commandFiles) {
    const filePath = path.join(foldersPath, file);
    const module = require(filePath);
    commands.push(module.data);
  }
  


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
