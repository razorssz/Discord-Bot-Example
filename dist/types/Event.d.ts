export interface Event {
    name: string;
    once?: boolean;
    execute: (...args: any[]) => Promise<void>;
}
//# sourceMappingURL=Event.d.ts.map