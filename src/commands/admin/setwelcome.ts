import { SlashCommandBuilder, ChatInputCommandInteraction, EmbedBuilder, PermissionFlagsBits } from 'discord.js';
import { Command } from '../../types/Command';

export default {
    data: new SlashCommandBuilder()
        .setName('setwelcome')
        .setDescription('Set a custom welcome message for a user')
        .addUserOption(option =>
            option.setName('user')
                .setDescription('User to set welcome message for')
                .setRequired(true)
        )
        .addStringOption(option =>
            option.setName('message')
                .setDescription('Custom welcome message')
                .setRequired(true)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
    async execute(interaction: ChatInputCommandInteraction, client: any) {
        const user = interaction.options.getUser('user');
        const message = interaction.options.get('message')?.value as string;

        if (!user) {
            const embed = new EmbedBuilder()
                .setTitle('❌ Error')
                .setDescription('User not found!')
                .setColor(0xff0000)
                .setTimestamp();

            return await interaction.reply({ embeds: [embed], ephemeral: true });
        }

        try {
            await client.welcomeManager.setWelcomeMessage(user.id, message);

            const embed = new EmbedBuilder()
                .setTitle('✅ Welcome Message Set')
                .setDescription(`Custom welcome message set for ${user.tag}`)
                .addFields({ name: 'Message', value: message })
                .setColor(0x00ff00)
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Error setting welcome message:', error);
            
            const embed = new EmbedBuilder()
                .setTitle('❌ Error')
                .setDescription('Failed to set welcome message. Please try again.')
                .setColor(0xff0000)
                .setTimestamp();

            await interaction.reply({ embeds: [embed], ephemeral: true });
        }
    }
} as Command;

