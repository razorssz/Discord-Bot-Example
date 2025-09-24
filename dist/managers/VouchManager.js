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
exports.VouchManager = void 0;
const discord_js_1 = require("discord.js");
const fs = __importStar(require("fs-extra"));
const path = __importStar(require("path"));
class VouchManager {
    constructor(client) {
        this.vouches = new Map();
        this.client = client;
        this.dataPath = path.join(process.cwd(), 'data', 'vouches.json');
        this.loadVouches();
    }
    async loadVouches() {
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
        }
        catch (error) {
            console.error('Error loading vouches:', error);
        }
    }
    async saveVouches() {
        try {
            const data = Array.from(this.vouches.values());
            await fs.writeJson(this.dataPath, data, { spaces: 2 });
        }
        catch (error) {
            console.error('Error saving vouches:', error);
        }
    }
    async createVouch(userId, vouchedUserId, rating, comment) {
        const vouchId = `vouch-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        const vouchData = {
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
    async verifyVouch(vouchId, verified) {
        const vouch = this.vouches.get(vouchId);
        if (!vouch)
            return;
        vouch.verified = verified;
        await this.saveVouches();
    }
    getUserVouches(userId) {
        return Array.from(this.vouches.values()).filter(vouch => vouch.vouchedUserId === userId);
    }
    getUserVouchCount(userId) {
        return this.getUserVouches(userId).length;
    }
    getUserAverageRating(userId) {
        const vouches = this.getUserVouches(userId);
        if (vouches.length === 0)
            return 0;
        const totalRating = vouches.reduce((sum, vouch) => sum + vouch.rating, 0);
        return totalRating / vouches.length;
    }
    async sendVouchEmbed(vouch) {
        const logChannelId = process.env.LOG_CHANNEL_ID;
        if (!logChannelId)
            return;
        const logChannel = this.client.channels.cache.get(logChannelId);
        if (!logChannel)
            return;
        const stars = '⭐'.repeat(vouch.rating);
        const embed = new discord_js_1.EmbedBuilder()
            .setTitle('⭐ New Vouch')
            .addFields({ name: 'From', value: `<@${vouch.userId}>`, inline: true }, { name: 'For', value: `<@${vouch.vouchedUserId}>`, inline: true }, { name: 'Rating', value: `${stars} (${vouch.rating}/5)`, inline: true }, { name: 'Comment', value: vouch.comment || 'No comment provided' })
            .setColor(0xffd700)
            .setTimestamp()
            .setFooter({ text: `Vouch ID: ${vouch.id}` });
        await logChannel.send({ embeds: [embed] });
    }
    getVouchById(vouchId) {
        return this.vouches.get(vouchId);
    }
    getAllVouches() {
        return Array.from(this.vouches.values());
    }
}
exports.VouchManager = VouchManager;
//# sourceMappingURL=VouchManager.js.map