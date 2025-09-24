import { Client, GuildMember, EmbedBuilder, TextChannel } from 'discord.js';
import * as fs from 'fs-extra';
import * as path from 'path';

export class WelcomeManager {
    private client: Client;
    private welcomeMessages: Map<string, string> = new Map();
    private dataPath: string;

    constructor(client: Client) {
        this.client = client;
        this.dataPath = path.join(process.cwd(), 'data', 'welcome_messages.json');
        this.loadWelcomeMessages();
    }

    private async loadWelcomeMessages(): Promise<void> {
        try {
            await fs.ensureDir(path.dirname(this.dataPath));
            if (await fs.pathExists(this.dataPath)) {
                const data = await fs.readJson(this.dataPath);
                this.welcomeMessages = new Map(Object.entries(data));
            }
        } catch (error) {
            console.error('Error loading welcome messages:', error);
        }
    }

    private async saveWelcomeMessages(): Promise<void> {
        try {
            const data = Object.fromEntries(this.welcomeMessages);
            await fs.writeJson(this.dataPath, data, { spaces: 2 });
        } catch (error) {
            console.error('Error saving welcome messages:', error);
        }
    }

    public async setWelcomeMessage(userId: string, message: string): Promise<void> {
        this.welcomeMessages.set(userId, message);
        await this.saveWelcomeMessages();
    }

    public getWelcomeMessage(userId: string): string {
        return this.welcomeMessages.get(userId) || this.getDefaultWelcomeMessage();
    }

    private getDefaultWelcomeMessage(): string {
        const messages = [
            "Welcome to our amazing community! We're thrilled to have you here! 🎉",
            "Hey there! Welcome aboard! Get ready for an awesome experience! ✨",
            "Welcome! You've just joined the best community on Discord! 🚀",
            "Hello and welcome! We're so excited you're here! 🌟",
            "Welcome to our server! You're going to love it here! 💫"
        ];
        return messages[Math.floor(Math.random() * messages.length)];
    }

    public async sendWelcomeMessage(member: GuildMember): Promise<void> {
        const welcomeChannelId = process.env.WELCOME_CHANNEL_ID;
        if (!welcomeChannelId) return;

        const welcomeChannel = this.client.channels.cache.get(welcomeChannelId) as TextChannel;
        if (!welcomeChannel) return;

        const customMessage = this.getWelcomeMessage(member.id);
        
        const embed = new EmbedBuilder()
            .setTitle('🎉 Welcome!')
            .setDescription(customMessage)
            .addFields(
                { name: 'User', value: `${member.user.tag}`, inline: true },
                { name: 'Account Created', value: `<t:${Math.floor(member.user.createdTimestamp / 1000)}:R>`, inline: true },
                { name: 'Member Count', value: `${member.guild.memberCount}`, inline: true }
            )
            .setThumbnail(member.user.displayAvatarURL())
            .setColor(0x00ff00)
            .setTimestamp()
            .setFooter({ text: `ID: ${member.id}` });

        await welcomeChannel.send({ embeds: [embed] });
        await welcomeChannel.send(`Welcome ${member}! Please read the rules and enjoy your stay!`);
    }

    public async sendGoodbyeMessage(member: GuildMember): Promise<void> {
        const welcomeChannelId = process.env.WELCOME_CHANNEL_ID;
        if (!welcomeChannelId) return;

        const welcomeChannel = this.client.channels.cache.get(welcomeChannelId) as TextChannel;
        if (!welcomeChannel) return;

        const embed = new EmbedBuilder()
            .setTitle('👋 Goodbye')
            .setDescription(`**${member.user.tag}** has left the server. We'll miss you!`)
            .setThumbnail(member.user.displayAvatarURL())
            .setColor(0xff0000)
            .setTimestamp()
            .setFooter({ text: `ID: ${member.id}` });

        await welcomeChannel.send({ embeds: [embed] });
    }
}

