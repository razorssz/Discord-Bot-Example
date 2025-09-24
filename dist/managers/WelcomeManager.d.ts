import { Client, GuildMember } from 'discord.js';
export declare class WelcomeManager {
    private client;
    private welcomeMessages;
    private dataPath;
    constructor(client: Client);
    private loadWelcomeMessages;
    private saveWelcomeMessages;
    setWelcomeMessage(userId: string, message: string): Promise<void>;
    getWelcomeMessage(userId: string): string;
    private getDefaultWelcomeMessage;
    sendWelcomeMessage(member: GuildMember): Promise<void>;
    sendGoodbyeMessage(member: GuildMember): Promise<void>;
}
//# sourceMappingURL=WelcomeManager.d.ts.map