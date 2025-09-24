"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.TicketManager = void 0;
const discord_js_1 = require("discord.js");
const fs = __importStar(require("fs-extra"));
const path = __importStar(require("path"));
class TicketManager {
    constructor(client) {
        this.tickets = new Map();
        this.client = client;
        this.dataPath = path.join(process.cwd(), 'data', 'tickets.json');
        this.loadTickets();
    }
    async loadTickets() {
        try {
            await fs.ensureDir(path.dirname(this.dataPath));
            if (await fs.pathExists(this.dataPath)) {
                const data = await fs.readJson(this.dataPath);
                for (const ticket of data) {
                    this.tickets.set(ticket.id, {
                        ...ticket,
                        createdAt: new Date(ticket.createdAt),
                        messages: ticket.messages.map((msg) => ({
                            ...msg,
                            timestamp: new Date(msg.timestamp)
                        }))
                    });
                }
            }
        }
        catch (error) {
            console.error('Error loading tickets:', error);
        }
    }
    async saveTickets() {
        try {
            const data = Array.from(this.tickets.values());
            await fs.writeJson(this.dataPath, data, { spaces: 2 });
        }
        catch (error) {
            console.error('Error saving tickets:', error);
        }
    }
    async createTicket(member, reason) {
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
                    deny: [discord_js_1.PermissionFlagsBits.ViewChannel]
                },
                {
                    id: member.id,
                    allow: [discord_js_1.PermissionFlagsBits.ViewChannel, discord_js_1.PermissionFlagsBits.SendMessages]
                }
            ]
        });
        const ticketData = {
            id: ticketId,
            userId: member.id,
            channelId: channel.id,
            createdAt: new Date(),
            status: 'open',
            messages: []
        };
        this.tickets.set(ticketId, ticketData);
        await this.saveTickets();
        const embed = new discord_js_1.EmbedBuilder()
            .setTitle('🎫 New Support Ticket')
            .setDescription(`**User:** ${member.user.tag}\n**Reason:** ${reason}`)
            .setColor(0x00ff00)
            .setTimestamp();
        const closeButton = new discord_js_1.ButtonBuilder()
            .setCustomId('close_ticket')
            .setLabel('Close Ticket')
            .setStyle(discord_js_1.ButtonStyle.Danger);
        const row = new discord_js_1.ActionRowBuilder().addComponents(closeButton);
        await channel.send({ embeds: [embed], components: [row] });
        await channel.send(`Welcome ${member}! Please describe your issue in detail and our staff will assist you shortly.`);
        await this.logTicketAction('created', ticketId, member.user.tag, reason);
    }
    async closeTicket(ticketId, closedBy) {
        const ticket = this.tickets.get(ticketId);
        if (!ticket)
            return;
        ticket.status = 'closed';
        await this.saveTickets();
        const channel = this.client.channels.cache.get(ticket.channelId);
        if (channel) {
            await channel.delete();
        }
        await this.logTicketAction('closed', ticketId, closedBy);
    }
    async addMessage(ticketId, userId, content, isStaff) {
        const ticket = this.tickets.get(ticketId);
        if (!ticket)
            return;
        const message = {
            userId,
            content,
            timestamp: new Date(),
            isStaff
        };
        ticket.messages.push(message);
        await this.saveTickets();
    }
    getTicketByChannel(channelId) {
        return Array.from(this.tickets.values()).find(ticket => ticket.channelId === channelId);
    }
    getTicketById(ticketId) {
        return this.tickets.get(ticketId);
    }
    async logTicketAction(action, ticketId, user, reason) {
        const logChannelId = process.env.LOG_CHANNEL_ID;
        if (!logChannelId)
            return;
        const logChannel = this.client.channels.cache.get(logChannelId);
        if (!logChannel)
            return;
        const embed = new discord_js_1.EmbedBuilder()
            .setTitle(`🎫 Ticket ${action.charAt(0).toUpperCase() + action.slice(1)}`)
            .addFields({ name: 'Ticket ID', value: ticketId, inline: true }, { name: 'User', value: user, inline: true }, { name: 'Action', value: action, inline: true })
            .setColor(action === 'created' ? 0x00ff00 : 0xff0000)
            .setTimestamp();
        if (reason) {
            embed.addFields({ name: 'Reason', value: reason });
        }
        await logChannel.send({ embeds: [embed] });
    }
}
exports.TicketManager = TicketManager;
//# sourceMappingURL=TicketManager.js.map