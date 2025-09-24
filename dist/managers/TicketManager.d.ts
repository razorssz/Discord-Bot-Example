import { Client, GuildMember } from 'discord.js';
import { TicketData } from '../types/Ticket';
export declare class TicketManager {
    private client;
    private tickets;
    private dataPath;
    constructor(client: Client);
    private loadTickets;
    private saveTickets;
    createTicket(member: GuildMember, reason: string): Promise<void>;
    closeTicket(ticketId: string, closedBy: string): Promise<void>;
    addMessage(ticketId: string, userId: string, content: string, isStaff: boolean): Promise<void>;
    getTicketByChannel(channelId: string): TicketData | undefined;
    getTicketById(ticketId: string): TicketData | undefined;
    private logTicketAction;
}
//# sourceMappingURL=TicketManager.d.ts.map