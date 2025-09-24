import { Client, GuildMember, TextChannel, EmbedBuilder, ButtonBuilder, ButtonStyle, ActionRowBuilder, PermissionFlagsBits } from 'discord.js';
import { TicketData, TicketMessage } from '../types/Ticket';
import * as fs from 'fs-extra';
import * as path from 'path';
import { fileURLToPath } from 'url';

export class TicketManager {
    private client: Client;
    private tickets: Map<string, TicketData> = new Map();
    private dataPath: string;

    constructor(client: Client) {
        this.client = client;
        this.dataPath = path.join(process.cwd(), 'data', 'tickets.json');
        this.loadTickets();
    }

    private async loadTickets(): Promise<void> {
        try {
            await fs.ensureDir(path.dirname(this.dataPath));
            if (await fs.pathExists(this.dataPath)) {
                const data = await fs.readJson(this.dataPath);
                for (const ticket of data) {
                    this.tickets.set(ticket.id, {
                        ...ticket,
                        createdAt: new Date(ticket.createdAt),
                        messages: ticket.messages.map((msg: any) => ({
                            ...msg,
                            timestamp: new Date(msg.timestamp)
                        }))
                    });
                }
            }
        } catch (error) {
            console.error('Error loading tickets:', error);
        }
    }

    private async saveTickets(): Promise<void> {
        try {
            const data = Array.from(this.tickets.values());
            await fs.writeJson(this.dataPath, data, { spaces: 2 });
        } catch (error) {
            console.error('Error saving tickets:', error);
        }
    }

    public async createTicket(member: GuildMember, reason: string): Promise<void> {
        const ticketId = `ticket-${Date.now()}`;
        const guild = member.guild;
        const categoryId = process.env.TICKET_CATEGORY_ID;
        
        if (!categoryId) {
            throw new Error('Ticket category ID not configured');
        }

        const channel = await guild.channels.create({
            name: `ticket-${member.user.username}`,
            type: 0,
            parent: categoryId,
            permissionOverwrites: [
                {
                    id: guild.roles.everyone.id,
                    deny: [PermissionFlagsBits.ViewChannel]
                },
                {
                    id: member.id,
                    allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages]
                }
            ]
        });

        const ticketData: TicketData = {
            id: ticketId,
            userId: member.id,
            channelId: channel.id,
            createdAt: new Date(),
            status: 'open',
            messages: []
        };

        this.tickets.set(ticketId, ticketData);
        await this.saveTickets();

        const embed = new EmbedBuilder()
            .setTitle('🎫 New Support Ticket')
            .setDescription(`**User:** ${member.user.tag}\n**Reason:** ${reason}`)
            .setColor(0x00ff00)
            .setTimestamp();

        const closeButton = new ButtonBuilder()
            .setCustomId('close_ticket')
            .setLabel('Close Ticket')
            .setStyle(ButtonStyle.Danger);

        const row = new ActionRowBuilder<ButtonBuilder>().addComponents(closeButton);

        await channel.send({ embeds: [embed], components: [row] });
        await channel.send(`Welcome ${member}! Please describe your issue in detail and our staff will assist you shortly.`);

        await this.logTicketAction('created', ticketId, member.user.tag, reason);
    }

    public async closeTicket(ticketId: string, closedBy: string): Promise<void> {
        const ticket = this.tickets.get(ticketId);
        if (!ticket) return;

        ticket.status = 'closed';
        await this.saveTickets();

        const channel = this.client.channels.cache.get(ticket.channelId) as TextChannel;
        if (channel) {
            await channel.delete();
        }

        await this.logTicketAction('closed', ticketId, closedBy);
    }

    public async addMessage(ticketId: string, userId: string, content: string, isStaff: boolean): Promise<void> {
        const ticket = this.tickets.get(ticketId);
        if (!ticket) return;

        const message: TicketMessage = {
            userId,
            content,
            timestamp: new Date(),
            isStaff
        };

        ticket.messages.push(message);
        await this.saveTickets();
    }

    public getTicketByChannel(channelId: string): TicketData | undefined {
        return Array.from(this.tickets.values()).find(ticket => ticket.channelId === channelId);
    }

    public getTicketById(ticketId: string): TicketData | undefined {
        return this.tickets.get(ticketId);
    }

    private async logTicketAction(action: string, ticketId: string, user: string, reason?: string): Promise<void> {
        const logChannelId = process.env.LOG_CHANNEL_ID;
        if (!logChannelId) return;

        const logChannel = this.client.channels.cache.get(logChannelId) as TextChannel;
        if (!logChannel) return;

        const embed = new EmbedBuilder()
            .setTitle(`🎫 Ticket ${action.charAt(0).toUpperCase() + action.slice(1)}`)
            .addFields(
                { name: 'Ticket ID', value: ticketId, inline: true },
                { name: 'User', value: user, inline: true },
                { name: 'Action', value: action, inline: true }
            )
            .setColor(action === 'created' ? 0x00ff00 : 0xff0000)
            .setTimestamp();

        if (reason) {
            embed.addFields({ name: 'Reason', value: reason });
        }

        await logChannel.send({ embeds: [embed] });
    }
}

