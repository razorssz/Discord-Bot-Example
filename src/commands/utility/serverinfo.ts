import { SlashCommandBuilder, ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import { Command } from '../../types/Command';

export default {
    data: new SlashCommandBuilder()
        .setName('serverinfo')
        .setDescription('Get information about the server'),
    async execute(interaction: ChatInputCommandInteraction, client: any) {
        const guild = interaction.guild;
        if (!guild) return;

        const owner = await guild.fetchOwner();
        const channels = guild.channels.cache.size;
        const roles = guild.roles.cache.size;
        const emojis = guild.emojis.cache.size;
        const stickers = guild.stickers.cache.size;

        const embed = new EmbedBuilder()
            .setTitle(`📊 ${guild.name}`)
            .setThumbnail(guild.iconURL())
            .addFields(
                { name: 'Owner', value: owner.user.tag, inline: true },
                { name: 'Members', value: guild.memberCount.toString(), inline: true },
                { name: 'Channels', value: channels.toString(), inline: true },
                { name: 'Roles', value: roles.toString(), inline: true },
                { name: 'Emojis', value: emojis.toString(), inline: true },
                { name: 'Stickers', value: stickers.toString(), inline: true },
                { name: 'Created', value: `<t:${Math.floor(guild.createdTimestamp / 1000)}:R>`, inline: true },
                { name: 'Boost Level', value: guild.premiumTier.toString(), inline: true },
                { name: 'Boosts', value: guild.premiumSubscriptionCount?.toString() || '0', inline: true }
            )
            .setColor(0x00ff00)
            .setTimestamp()
            .setFooter({ text: `ID: ${guild.id}` });

        await interaction.reply({ embeds: [embed] });
    }
} as Command;

