import { Client, GatewayIntentBits, Collection, Events } from 'discord.js';
import { config } from 'dotenv';
import { readdirSync } from 'fs';
import { join } from 'path';
import { Command } from './types/Command';
import { Event } from './types/Event';
import { TicketManager } from './managers/TicketManager';
import { WelcomeManager } from './managers/WelcomeManager';
import { VouchManager } from './managers/VouchManager';

config();

export class Bot {
    public client: Client;
    public commands: Collection<string, Command>;
    public ticketManager: TicketManager;
    public welcomeManager: WelcomeManager;
    public vouchManager: VouchManager;

    constructor() {
        this.client = new Client({
            intents: [
                GatewayIntentBits.Guilds,
                GatewayIntentBits.GuildMessages,
                GatewayIntentBits.MessageContent,
                GatewayIntentBits.GuildMembers,
                GatewayIntentBits.GuildMessageReactions
            ]
        });

        this.commands = new Collection();
        this.ticketManager = new TicketManager(this.client);
        this.welcomeManager = new WelcomeManager(this.client);
        this.vouchManager = new VouchManager(this.client);

        this.loadCommands();
        this.loadEvents();
    }

    private async loadCommands(): Promise<void> {
        const commandFolders = readdirSync(join(process.cwd(), 'dist', 'commands'));
        
        for (const folder of commandFolders) {
            const commandFiles = readdirSync(join(process.cwd(), 'dist', 'commands', folder)).filter(file => file.endsWith('.js'));
            
            for (const file of commandFiles) {
                const command: Command = require(join(process.cwd(), 'dist', 'commands', folder, file)).default;
                this.commands.set(command.data.name, command);
            }
        }
    }

    private async loadEvents(): Promise<void> {
        const eventFiles = readdirSync(join(process.cwd(), 'dist', 'events')).filter(file => file.endsWith('.js'));
        
        for (const file of eventFiles) {
            const event: Event = require(join(process.cwd(), 'dist', 'events', file)).default;
            
            if (event.once) {
                this.client.once(event.name, (...args) => event.execute(...args, this));
            } else {
                this.client.on(event.name, (...args) => event.execute(...args, this));
            }
        }
    }

    public async start(): Promise<void> {
        try {
            await this.client.login(process.env.DISCORD_TOKEN);
        } catch (error) {
            console.error('Failed to start bot:', error);
        }
    }
}

const bot = new Bot();
bot.start();

