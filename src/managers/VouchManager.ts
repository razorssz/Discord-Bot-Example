import { Client, EmbedBuilder, TextChannel } from 'discord.js';
import { VouchData } from '../types/Vouch';
import * as fs from 'fs-extra';
import * as path from 'path';

export class VouchManager {
    private client: Client;
    private vouches: Map<string, VouchData> = new Map();
    private dataPath: string;

    constructor(client: Client) {
        this.client = client;
        this.dataPath = path.join(process.cwd(), 'data', 'vouches.json');
        this.loadVouches();
    }

    private async loadVouches(): Promise<void> {
        try {
            await fs.ensureDir(path.dirname(this.dataPath));
            if (await fs.pathExists(this.dataPath)) {
                const data = await fs.readJson(this.dataPath);
                for (const vouch of data) {
                    this.vouches.set(vouch.id, {
                        ...vouch,
                        timestamp: new Date(vouch.timestamp)
                    });
                }
            }
        } catch (error) {
            console.error('Error loading vouches:', error);
        }
    }

    private async saveVouches(): Promise<void> {
        try {
            const data = Array.from(this.vouches.values());
            await fs.writeJson(this.dataPath, data, { spaces: 2 });
        } catch (error) {
            console.error('Error saving vouches:', error);
        }
    }

    public async createVouch(userId: string, vouchedUserId: string, rating: number, comment: string): Promise<VouchData> {
        const vouchId = `vouch-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        
        const vouchData: VouchData = {
            id: vouchId,
            userId,
            vouchedUserId,
            rating,
            comment,
            timestamp: new Date(),
            verified: false
        };

        this.vouches.set(vouchId, vouchData);
        await this.saveVouches();

        return vouchData;
    }

    public async verifyVouch(vouchId: string, verified: boolean): Promise<void> {
        const vouch = this.vouches.get(vouchId);
        if (!vouch) return;

        vouch.verified = verified;
        await this.saveVouches();
    }

    public getUserVouches(userId: string): VouchData[] {
        return Array.from(this.vouches.values()).filter(vouch => vouch.vouchedUserId === userId);
    }

    public getUserVouchCount(userId: string): number {
        return this.getUserVouches(userId).length;
    }

    public getUserAverageRating(userId: string): number {
        const vouches = this.getUserVouches(userId);
        if (vouches.length === 0) return 0;
        
        const totalRating = vouches.reduce((sum, vouch) => sum + vouch.rating, 0);
        return totalRating / vouches.length;
    }

    public async sendVouchEmbed(vouch: VouchData): Promise<void> {
        const logChannelId = process.env.LOG_CHANNEL_ID;
        if (!logChannelId) return;

        const logChannel = this.client.channels.cache.get(logChannelId) as TextChannel;
        if (!logChannel) return;

        const stars = '⭐'.repeat(vouch.rating);
        const embed = new EmbedBuilder()
            .setTitle('⭐ New Vouch')
            .addFields(
                { name: 'From', value: `<@${vouch.userId}>`, inline: true },
                { name: 'For', value: `<@${vouch.vouchedUserId}>`, inline: true },
                { name: 'Rating', value: `${stars} (${vouch.rating}/5)`, inline: true },
                { name: 'Comment', value: vouch.comment || 'No comment provided' }
            )
            .setColor(0xffd700)
            .setTimestamp()
            .setFooter({ text: `Vouch ID: ${vouch.id}` });

        await logChannel.send({ embeds: [embed] });
    }

    public getVouchById(vouchId: string): VouchData | undefined {
        return this.vouches.get(vouchId);
    }

    public getAllVouches(): VouchData[] {
        return Array.from(this.vouches.values());
    }
}

