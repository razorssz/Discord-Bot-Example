"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Bot = void 0;
const discord_js_1 = require("discord.js");
const dotenv_1 = require("dotenv");
const fs_1 = require("fs");
const path_1 = require("path");
const TicketManager_1 = require("./managers/TicketManager");
const WelcomeManager_1 = require("./managers/WelcomeManager");
const VouchManager_1 = require("./managers/VouchManager");
(0, dotenv_1.config)();
class Bot {
    constructor() {
        this.client = new discord_js_1.Client({
            intents: [
                discord_js_1.GatewayIntentBits.Guilds,
                discord_js_1.GatewayIntentBits.GuildMessages,
                discord_js_1.GatewayIntentBits.MessageContent,
                discord_js_1.GatewayIntentBits.GuildMembers,
                discord_js_1.GatewayIntentBits.GuildMessageReactions
            ]
        });
        this.commands = new discord_js_1.Collection();
        this.ticketManager = new TicketManager_1.TicketManager(this.client);
        this.welcomeManager = new WelcomeManager_1.WelcomeManager(this.client);
        this.vouchManager = new VouchManager_1.VouchManager(this.client);
        this.loadCommands();
        this.loadEvents();
    }
    async loadCommands() {
        const commandFolders = (0, fs_1.readdirSync)((0, path_1.join)(process.cwd(), 'dist', 'commands'));
        for (const folder of commandFolders) {
            const commandFiles = (0, fs_1.readdirSync)((0, path_1.join)(process.cwd(), 'dist', 'commands', folder)).filter(file => file.endsWith('.js'));
            for (const file of commandFiles) {
                const command = require((0, path_1.join)(process.cwd(), 'dist', 'commands', folder, file)).default;
                this.commands.set(command.data.name, command);
            }
        }
    }
    async loadEvents() {
        const eventFiles = (0, fs_1.readdirSync)((0, path_1.join)(process.cwd(), 'dist', 'events')).filter(file => file.endsWith('.js'));
        for (const file of eventFiles) {
            const event = require((0, path_1.join)(process.cwd(), 'dist', 'events', file)).default;
            if (event.once) {
                this.client.once(event.name, (...args) => event.execute(...args, this));
            }
            else {
                this.client.on(event.name, (...args) => event.execute(...args, this));
            }
        }
    }
    async start() {
        try {
            await this.client.login(process.env.DISCORD_TOKEN);
        }
        catch (error) {
            console.error('Failed to start bot:', error);
        }
    }
}
exports.Bot = Bot;
const bot = new Bot();
bot.start();
//# sourceMappingURL=index.js.map