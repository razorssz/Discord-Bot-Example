"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    name: 'interactionCreate',
    async execute(interaction, client) {
        if (interaction.isCommand()) {
            const command = client.commands.get(interaction.commandName);
            if (!command)
                return;
            try {
                await command.execute(interaction, client.client);
            }
            catch (error) {
                console.error('Error executing command:', error);
                await interaction.reply({ content: 'There was an error executing this command!', ephemeral: true });
            }
        }
        if (interaction.isButton()) {
            const buttonInteraction = interaction;
            if (buttonInteraction.customId === 'close_ticket') {
                const ticket = client.ticketManager.getTicketByChannel(buttonInteraction.channelId);
                if (ticket) {
                    await client.ticketManager.closeTicket(ticket.id, buttonInteraction.user.tag);
                    await buttonInteraction.reply({ content: 'Ticket closed successfully!', ephemeral: true });
                }
            }
        }
    }
};
//# sourceMappingURL=interactionCreate.js.map