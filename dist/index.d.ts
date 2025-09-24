import { Client, Collection } from 'discord.js';
import { Command } from './types/Command';
import { TicketManager } from './managers/TicketManager';
import { WelcomeManager } from './managers/WelcomeManager';
import { VouchManager } from './managers/VouchManager';
export declare class Bot {
    client: Client;
    commands: Collection<string, Command>;
    ticketManager: TicketManager;
    welcomeManager: WelcomeManager;
    vouchManager: VouchManager;
    constructor();
    private loadCommands;
    private loadEvents;
    start(): Promise<void>;
}
//# sourceMappingURL=index.d.ts.map