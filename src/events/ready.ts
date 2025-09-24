import { Event } from '../types/Event';
import { Events } from 'discord.js';

export default {
    name: 'ready',
    once: true,
    async execute(client: any) {
        console.log(`✅ Bot is online! Logged in as ${client.client.user.tag}`);
        console.log(`📊 Serving ${client.client.guilds.cache.size} guilds`);
        
        client.client.user.setActivity('with Discord.js', { type: 2 });
    }
} as Event;

