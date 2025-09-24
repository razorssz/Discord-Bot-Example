"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    name: 'guildMemberAdd',
    async execute(member, client) {
        await client.welcomeManager.sendWelcomeMessage(member);
    }
};
//# sourceMappingURL=guildMemberAdd.js.map