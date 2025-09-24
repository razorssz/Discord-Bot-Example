import { REST, Routes } from 'discord.js';
import { config } from 'dotenv';
import { readdirSync } from 'fs';
import { join } from 'path';
import { Command } from './types/Command';

config();

const commands: any[] = [];

const commandFolders = readdirSync(join(process.cwd(), 'dist', 'commands'));

for (const folder of commandFolders) {
    const commandFiles = readdirSync(join(process.cwd(), 'dist', 'commands', folder)).filter(file => file.endsWith('.js'));
    
    for (const file of commandFiles) {
        const command: Command = require(join(process.cwd(), 'dist', 'commands', folder, file)).default;
        commands.push(command.data.toJSON());
    }
}

const rest = new REST().setToken(process.env.DISCORD_TOKEN!);

(async () => {
    try {
        console.log(`Started refreshing ${commands.length} application (/) commands.`);

        const data: any = await rest.put(
            Routes.applicationGuildCommands(process.env.CLIENT_ID!, process.env.GUILD_ID!),
            { body: commands },
        );

        console.log(`Successfully reloaded ${data.length} application (/) commands.`);
    } catch (error) {
        console.error(error);
    }
})();

