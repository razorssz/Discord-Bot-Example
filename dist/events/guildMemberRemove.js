"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    name: 'guildMemberRemove',
    async execute(member, client) {
        await client.welcomeManager.sendGoodbyeMessage(member);
    }
};
//# sourceMappingURL=guildMemberRemove.js.map