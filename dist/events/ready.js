"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    name: 'ready',
    once: true,
    async execute(client) {
        console.log(`✅ Bot is online! Logged in as ${client.client.user.tag}`);
        console.log(`📊 Serving ${client.client.guilds.cache.size} guilds`);
        client.client.user.setActivity('with Discord.js', { type: 2 });
    }
};
//# sourceMappingURL=ready.js.map