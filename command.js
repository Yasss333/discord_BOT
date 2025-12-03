import { REST, Routes } from "discord.js";
require("dotenv").config();
const commands = [
  {
    name: "create",
    description: "this creats a SHORT URL ",
  },
];

const rest = new REST({ version: "10" }).setToken(
  process.env.DISCORD_TOKEN
);

(async () => {
  try {
    console.log("Refreshing slash commands...");

    await rest.put(
      Routes.applicationGuildCommands(
        "1445345053022359602", // your bot's application ID
        "1445339895060234342" // your server (guild) ID
      ),
      { body: commands }
    );

    console.log("Slash commands loaded!");
  } catch (error) {
    console.error(error);
  }
})();
