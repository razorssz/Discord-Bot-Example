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
exports.WelcomeManager = void 0;
const discord_js_1 = require("discord.js");
const fs = __importStar(require("fs-extra"));
const path = __importStar(require("path"));
class WelcomeManager {
    constructor(client) {
        this.welcomeMessages = new Map();
        this.client = client;
        this.dataPath = path.join(process.cwd(), 'data', 'welcome_messages.json');
        this.loadWelcomeMessages();
    }
    async loadWelcomeMessages() {
        try {
            await fs.ensureDir(path.dirname(this.dataPath));
            if (await fs.pathExists(this.dataPath)) {
                const data = await fs.readJson(this.dataPath);
                this.welcomeMessages = new Map(Object.entries(data));
            }
        }
        catch (error) {
            console.error('Error loading welcome messages:', error);
        }
    }
    async saveWelcomeMessages() {
        try {
            const data = Object.fromEntries(this.welcomeMessages);
            await fs.writeJson(this.dataPath, data, { spaces: 2 });
        }
        catch (error) {
            console.error('Error saving welcome messages:', error);
        }
    }
    async setWelcomeMessage(userId, message) {
        this.welcomeMessages.set(userId, message);
        await this.saveWelcomeMessages();
    }
    getWelcomeMessage(userId) {
        return this.welcomeMessages.get(userId) || this.getDefaultWelcomeMessage();
    }
    getDefaultWelcomeMessage() {
        const messages = [
            "Welcome to our amazing community! We're thrilled to have you here! 🎉",
            "Hey there! Welcome aboard! Get ready for an awesome experience! ✨",
            "Welcome! You've just joined the best community on Discord! 🚀",
            "Hello and welcome! We're so excited you're here! 🌟",
            "Welcome to our server! You're going to love it here! 💫"
        ];
        return messages[Math.floor(Math.random() * messages.length)];
    }
    async sendWelcomeMessage(member) {
        const welcomeChannelId = process.env.WELCOME_CHANNEL_ID;
        if (!welcomeChannelId)
            return;
        const welcomeChannel = this.client.channels.cache.get(welcomeChannelId);
        if (!welcomeChannel)
            return;
        const customMessage = this.getWelcomeMessage(member.id);
        const embed = new discord_js_1.EmbedBuilder()
            .setTitle('🎉 Welcome!')
            .setDescription(customMessage)
            .addFields({ name: 'User', value: `${member.user.tag}`, inline: true }, { name: 'Account Created', value: `<t:${Math.floor(member.user.createdTimestamp / 1000)}:R>`, inline: true }, { name: 'Member Count', value: `${member.guild.memberCount}`, inline: true })
            .setThumbnail(member.user.displayAvatarURL())
            .setColor(0x00ff00)
            .setTimestamp()
            .setFooter({ text: `ID: ${member.id}` });
        await welcomeChannel.send({ embeds: [embed] });
        await welcomeChannel.send(`Welcome ${member}! Please read the rules and enjoy your stay!`);
    }
    async sendGoodbyeMessage(member) {
        const welcomeChannelId = process.env.WELCOME_CHANNEL_ID;
        if (!welcomeChannelId)
            return;
        const welcomeChannel = this.client.channels.cache.get(welcomeChannelId);
        if (!welcomeChannel)
            return;
        const embed = new discord_js_1.EmbedBuilder()
            .setTitle('👋 Goodbye')
            .setDescription(`**${member.user.tag}** has left the server. We'll miss you!`)
            .setThumbnail(member.user.displayAvatarURL())
            .setColor(0xff0000)
            .setTimestamp()
            .setFooter({ text: `ID: ${member.id}` });
        await welcomeChannel.send({ embeds: [embed] });
    }
}
exports.WelcomeManager = WelcomeManager;
//# sourceMappingURL=WelcomeManager.js.map