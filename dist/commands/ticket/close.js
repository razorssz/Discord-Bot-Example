"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
exports.default = {
    data: new discord_js_1.SlashCommandBuilder()
        .setName('close')
        .setDescription('Close the current ticket')
        .setDefaultMemberPermissions(discord_js_1.PermissionFlagsBits.ManageChannels),
    async execute(interaction, client) {
        const ticket = client.ticketManager.getTicketByChannel(interaction.channelId);
        if (!ticket) {
            const embed = new discord_js_1.EmbedBuilder()
                .setTitle('❌ Error')
                .setDescription('This is not a ticket channel!')
                .setColor(0xff0000)
                .setTimestamp();
            return await interaction.reply({ embeds: [embed], ephemeral: true });
        }
        if (ticket.status === 'closed') {
            const embed = new discord_js_1.EmbedBuilder()
                .setTitle('❌ Error')
                .setDescription('This ticket is already closed!')
                .setColor(0xff0000)
                .setTimestamp();
            return await interaction.reply({ embeds: [embed], ephemeral: true });
        }
        try {
            await client.ticketManager.closeTicket(ticket.id, interaction.user.tag);
            const embed = new discord_js_1.EmbedBuilder()
                .setTitle('✅ Ticket Closed')
                .setDescription('The ticket has been closed successfully!')
                .setColor(0x00ff00)
                .setTimestamp();
            await interaction.reply({ embeds: [embed] });
        }
        catch (error) {
            console.error('Error closing ticket:', error);
            const embed = new discord_js_1.EmbedBuilder()
                .setTitle('❌ Error')
                .setDescription('Failed to close ticket. Please try again.')
                .setColor(0xff0000)
                .setTimestamp();
            await interaction.reply({ embeds: [embed], ephemeral: true });
        }
    }
};
//# sourceMappingURL=close.js.map