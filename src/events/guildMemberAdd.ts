import { Event } from '../types/Event';
import { Events } from 'discord.js';

export default {
    name: 'guildMemberAdd',
    async execute(member: any, client: any) {
        await client.welcomeManager.sendWelcomeMessage(member);
    }
} as Event;

