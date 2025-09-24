import { Event } from '../types/Event';
import { Events } from 'discord.js';

export default {
    name: 'guildMemberRemove',
    async execute(member: any, client: any) {
        await client.welcomeManager.sendGoodbyeMessage(member);
    }
} as Event;

