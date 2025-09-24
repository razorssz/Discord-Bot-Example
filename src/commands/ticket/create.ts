import { SlashCommandBuilder, ChatInputCommandInteraction, EmbedBuilder } from 'discord.js';
import { Command } from '../../types/Command';

export default {
    data: new SlashCommandBuilder()
        .setName('ticket')
        .setDescription('Create a support ticket')
        .addStringOption(option =>
            option.setName('reason')
                .setDescription('Reason for creating the ticket')
                .setRequired(true)
        ),
    async execute(interaction: ChatInputCommandInteraction, client: any) {
        const reason = interaction.options.get('reason')?.value as string;
        
        try {
            await client.ticketManager.createTicket(interaction.member, reason);
            
            const embed = new EmbedBuilder()
                .setTitle('✅ Ticket Created')
                .setDescription('Your support ticket has been created successfully!')
                .setColor(0x00ff00)
                .setTimestamp();

            await interaction.reply({ embeds: [embed], ephemeral: true });
        } catch (error) {
            console.error('Error creating ticket:', error);
            
            const embed = new EmbedBuilder()
                .setTitle('❌ Error')
                .setDescription('Failed to create ticket. Please try again later.')
                .setColor(0xff0000)
                .setTimestamp();

            await interaction.reply({ embeds: [embed], ephemeral: true });
        }
    }
} as Command;

