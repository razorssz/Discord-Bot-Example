import { Event } from '../types/Event';
import { Events } from 'discord.js';

export default {
    name: 'messageCreate',
    async execute(message: any, client: any) {
        if (message.author.bot) return;

        const ticket = client.ticketManager.getTicketByChannel(message.channelId);
        if (ticket && ticket.status === 'open') {
            const isStaff = message.member?.roles.cache.some((role: any) => 
                role.permissions.has('ManageMessages') || role.name.toLowerCase().includes('staff')
            );
            
            await client.ticketManager.addMessage(
                ticket.id,
                message.author.id,
                message.content,
                isStaff || false
            );
        }
    }
} as Event;

