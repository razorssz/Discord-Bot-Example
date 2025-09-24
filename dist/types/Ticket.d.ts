export interface TicketData {
    id: string;
    userId: string;
    channelId: string;
    createdAt: Date;
    status: 'open' | 'closed';
    messages: TicketMessage[];
}
export interface TicketMessage {
    userId: string;
    content: string;
    timestamp: Date;
    isStaff: boolean;
}
//# sourceMappingURL=Ticket.d.ts.map