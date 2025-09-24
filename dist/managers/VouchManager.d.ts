import { Client } from 'discord.js';
import { VouchData } from '../types/Vouch';
export declare class VouchManager {
    private client;
    private vouches;
    private dataPath;
    constructor(client: Client);
    private loadVouches;
    private saveVouches;
    createVouch(userId: string, vouchedUserId: string, rating: number, comment: string): Promise<VouchData>;
    verifyVouch(vouchId: string, verified: boolean): Promise<void>;
    getUserVouches(userId: string): VouchData[];
    getUserVouchCount(userId: string): number;
    getUserAverageRating(userId: string): number;
    sendVouchEmbed(vouch: VouchData): Promise<void>;
    getVouchById(vouchId: string): VouchData | undefined;
    getAllVouches(): VouchData[];
}
//# sourceMappingURL=VouchManager.d.ts.map