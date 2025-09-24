"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
exports.default = {
    data: new discord_js_1.SlashCommandBuilder()
        .setName('ping')
        .setDescription('Check bot latency'),
    async execute(interaction, client) {
        const sent = await interaction.reply({ content: 'Pinging...', fetchReply: true });
        const roundtrip = sent.createdTimestamp - interaction.createdTimestamp;
        const websocket = client.client.ws.ping;
        const embed = new discord_js_1.EmbedBuilder()
            .setTitle('🏓 Pong!')
            .addFields({ name: 'Roundtrip', value: `${roundtrip}ms`, inline: true }, { name: 'Websocket', value: `${websocket}ms`, inline: true }, { name: 'Uptime', value: `${Math.floor(client.client.uptime / 1000)}s`, inline: true })
            .setColor(0x00ff00)
            .setTimestamp();
        await interaction.editReply({ content: '', embeds: [embed] });
    }
};
//# sourceMappingURL=ping.js.map