import { SlashCommandBuilder, ChatInputCommandInteraction, EmbedBuilder, User } from 'discord.js';
import { Command } from '../../types/Command';

export default {
    data: new SlashCommandBuilder()
        .setName('vouch')
        .setDescription('Give a vouch to another user')
        .addUserOption(option =>
            option.setName('user')
                .setDescription('User to vouch for')
                .setRequired(true)
        )
        .addIntegerOption(option =>
            option.setName('rating')
                .setDescription('Rating from 1-5 stars')
                .setRequired(true)
                .setMinValue(1)
                .setMaxValue(5)
        )
        .addStringOption(option =>
            option.setName('comment')
                .setDescription('Comment about the user')
                .setRequired(false)
        ),
    async execute(interaction: ChatInputCommandInteraction, client: any) {
        const user = interaction.options.getUser('user') as User;
        const rating = interaction.options.get('rating')?.value as number;
        const comment = interaction.options.get('comment')?.value as string || 'No comment provided';

        if (user.id === interaction.user.id) {
            const embed = new EmbedBuilder()
                .setTitle('❌ Error')
                .setDescription('You cannot vouch for yourself!')
                .setColor(0xff0000)
                .setTimestamp();

            return await interaction.reply({ embeds: [embed], ephemeral: true });
        }

        try {
            const vouch = await client.vouchManager.createVouch(
                interaction.user.id,
                user.id,
                rating,
                comment
            );

            await client.vouchManager.sendVouchEmbed(vouch);

            const embed = new EmbedBuilder()
                .setTitle('✅ Vouch Created')
                .setDescription(`Successfully vouched for ${user.tag} with ${rating} star${rating > 1 ? 's' : ''}!`)
                .setColor(0x00ff00)
                .setTimestamp();

            await interaction.reply({ embeds: [embed], ephemeral: true });
        } catch (error) {
            console.error('Error creating vouch:', error);
            
            const embed = new EmbedBuilder()
                .setTitle('❌ Error')
                .setDescription('Failed to create vouch. Please try again later.')
                .setColor(0xff0000)
                .setTimestamp();

            await interaction.reply({ embeds: [embed], ephemeral: true });
        }
    }
} as Command;

