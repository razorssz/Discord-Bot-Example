"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const dotenv_1 = require("dotenv");
const fs_1 = require("fs");
const path_1 = require("path");
(0, dotenv_1.config)();
const commands = [];
const commandFolders = (0, fs_1.readdirSync)((0, path_1.join)(process.cwd(), 'dist', 'commands'));
for (const folder of commandFolders) {
    const commandFiles = (0, fs_1.readdirSync)((0, path_1.join)(process.cwd(), 'dist', 'commands', folder)).filter(file => file.endsWith('.js'));
    for (const file of commandFiles) {
        const command = require((0, path_1.join)(process.cwd(), 'dist', 'commands', folder, file)).default;
        commands.push(command.data.toJSON());
    }
}
const rest = new discord_js_1.REST().setToken(process.env.DISCORD_TOKEN);
(async () => {
    try {
        console.log(`Started refreshing ${commands.length} application (/) commands.`);
        const data = await rest.put(discord_js_1.Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID), { body: commands });
        console.log(`Successfully reloaded ${data.length} application (/) commands.`);
    }
    catch (error) {
        console.error(error);
    }
})();
//# sourceMappingURL=deploy-commands.js.map