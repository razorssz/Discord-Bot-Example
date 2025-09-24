import { SlashCommandBuilder, ChatInputCommandInteraction, EmbedBuilder, PermissionFlagsBits, GuildMember } from 'discord.js';
import { Command } from '../../types/Command';

export default {
    data: new SlashCommandBuilder()
        .setName('kick')
        .setDescription('Kick a user from the server')
        .addUserOption(option =>
            option.setName('user')
                .setDescription('User to kick')
                .setRequired(true)
        )
        .addStringOption(option =>
            option.setName('reason')
                .setDescription('Reason for the kick')
                .setRequired(false)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),
    async execute(interaction: ChatInputCommandInteraction, client: any) {
        const user = interaction.options.getUser('user');
        const reason = interaction.options.get('reason')?.value as string || 'No reason provided';

        if (!user) {
            const embed = new EmbedBuilder()
                .setTitle('❌ Error')
                .setDescription('User not found!')
                .setColor(0xff0000)
                .setTimestamp();

            return await interaction.reply({ embeds: [embed], ephemeral: true });
        }

        try {
            const member = interaction.guild?.members.cache.get(user.id) as GuildMember;
            
            if (!member) {
                const embed = new EmbedBuilder()
                    .setTitle('❌ Error')
                    .setDescription('User is not in this server!')
                    .setColor(0xff0000)
                    .setTimestamp();

                return await interaction.reply({ embeds: [embed], ephemeral: true });
            }

            await member.kick(reason);

            const embed = new EmbedBuilder()
                .setTitle('👢 User Kicked')
                .addFields(
                    { name: 'User', value: user.tag, inline: true },
                    { name: 'Reason', value: reason, inline: true },
                    { name: 'Moderator', value: interaction.user.tag, inline: true }
                )
                .setColor(0xffa500)
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error kicking user:', error);
            
            const embed = new EmbedBuilder()
                .setTitle('❌ Error')
                .setDescription('Failed to kick user. Check my permissions.')
                .setColor(0xff0000)
                .setTimestamp();

            await interaction.reply({ embeds: [embed], ephemeral: true });
        }
    }
} as Command;

