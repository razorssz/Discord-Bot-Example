"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
exports.default = {
    data: new discord_js_1.SlashCommandBuilder()
        .setName('ticket')
        .setDescription('Create a support ticket')
        .addStringOption(option => option.setName('reason')
        .setDescription('Reason for creating the ticket')
        .setRequired(true)),
    async execute(interaction, client) {
        const reason = interaction.options.get('reason')?.value;
        try {
            await client.ticketManager.createTicket(interaction.member, reason);
            const embed = new discord_js_1.EmbedBuilder()
                .setTitle('✅ Ticket Created')
                .setDescription('Your support ticket has been created successfully!')
                .setColor(0x00ff00)
                .setTimestamp();
            await interaction.reply({ embeds: [embed], ephemeral: true });
        }
        catch (error) {
            console.error('Error creating ticket:', error);
            const embed = new discord_js_1.EmbedBuilder()
                .setTitle('❌ Error')
                .setDescription('Failed to create ticket. Please try again later.')
                .setColor(0xff0000)
                .setTimestamp();
            await interaction.reply({ embeds: [embed], ephemeral: true });
        }
    }
};
//# sourceMappingURL=create.js.map