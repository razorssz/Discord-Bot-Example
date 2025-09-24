import { SlashCommandBuilder, ChatInputCommandInteraction, EmbedBuilder, User } from 'discord.js';
import { Command } from '../../types/Command';

export default {
    data: new SlashCommandBuilder()
        .setName('profile')
        .setDescription('View a user\'s vouch profile')
        .addUserOption(option =>
            option.setName('user')
                .setDescription('User to view profile for')
                .setRequired(false)
        ),
    async execute(interaction: ChatInputCommandInteraction, client: any) {
        const user = (interaction.options.getUser('user') || interaction.user) as User;
        const vouches = client.vouchManager.getUserVouches(user.id);
        const averageRating = client.vouchManager.getUserAverageRating(user.id);
        const vouchCount = client.vouchManager.getUserVouchCount(user.id);

        const embed = new EmbedBuilder()
            .setTitle(`📊 ${user.tag}'s Profile`)
            .setThumbnail(user.displayAvatarURL())
            .addFields(
                { name: 'Total Vouches', value: vouchCount.toString(), inline: true },
                { name: 'Average Rating', value: averageRating.toFixed(1), inline: true },
                { name: 'Stars', value: '⭐'.repeat(Math.round(averageRating)), inline: true }
            )
            .setColor(0x00ff00)
            .setTimestamp()
            .setFooter({ text: `ID: ${user.id}` });

        if (vouches.length > 0) {
            const recentVouches = vouches.slice(-3).reverse();
            const vouchList = recentVouches.map((vouch: any) => 
                `⭐${vouch.rating}/5 - ${vouch.comment.substring(0, 50)}${vouch.comment.length > 50 ? '...' : ''}`
            ).join('\n');
            
            embed.addFields({ name: 'Recent Vouches', value: vouchList || 'No vouches yet' });
        }

        await interaction.reply({ embeds: [embed] });
    }
} as Command;

