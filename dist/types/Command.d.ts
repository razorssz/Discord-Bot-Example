import { SlashCommandBuilder, ChatInputCommandInteraction, Client } from 'discord.js';
export interface Command {
    data: SlashCommandBuilder;
    execute: (interaction: ChatInputCommandInteraction, client: Client) => Promise<void>;
}
//# sourceMappingURL=Command.d.ts.map