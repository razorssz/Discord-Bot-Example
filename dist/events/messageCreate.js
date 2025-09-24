"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    name: 'messageCreate',
    async execute(message, client) {
        if (message.author.bot)
            return;
        const ticket = client.ticketManager.getTicketByChannel(message.channelId);
        if (ticket && ticket.status === 'open') {
            const isStaff = message.member?.roles.cache.some((role) => role.permissions.has('ManageMessages') || role.name.toLowerCase().includes('staff'));
            await client.ticketManager.addMessage(ticket.id, message.author.id, message.content, isStaff || false);
        }
    }
};
//# sourceMappingURL=messageCreate.js.map