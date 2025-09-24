import { SlashCommandBuilder, ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import { Command } from '../../types/Command';

export default {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Check bot latency'),
    async execute(interaction: ChatInputCommandInteraction, client: any) {
        const sent = await interaction.reply({ content: 'Pinging...', fetchReply: true });
        const roundtrip = sent.createdTimestamp - interaction.createdTimestamp;
        const websocket = client.client.ws.ping;

        const embed = new EmbedBuilder()
            .setTitle('🏓 Pong!')
            .addFields(
                { name: 'Roundtrip', value: `${roundtrip}ms`, inline: true },
                { name: 'Websocket', value: `${websocket}ms`, inline: true },
                { name: 'Uptime', value: `${Math.floor(client.client.uptime / 1000)}s`, inline: true }
            )
            .setColor(0x00ff00)
            .setTimestamp();

        await interaction.editReply({ content: '', embeds: [embed] });
    }
} as Command;

