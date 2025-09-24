"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
exports.default = {
    data: new discord_js_1.SlashCommandBuilder()
        .setName('profile')
        .setDescription('View a user\'s vouch profile')
        .addUserOption(option => option.setName('user')
        .setDescription('User to view profile for')
        .setRequired(false)),
    async execute(interaction, client) {
        const user = (interaction.options.getUser('user') || interaction.user);
        const vouches = client.vouchManager.getUserVouches(user.id);
        const averageRating = client.vouchManager.getUserAverageRating(user.id);
        const vouchCount = client.vouchManager.getUserVouchCount(user.id);
        const embed = new discord_js_1.EmbedBuilder()
            .setTitle(`📊 ${user.tag}'s Profile`)
            .setThumbnail(user.displayAvatarURL())
            .addFields({ name: 'Total Vouches', value: vouchCount.toString(), inline: true }, { name: 'Average Rating', value: averageRating.toFixed(1), inline: true }, { name: 'Stars', value: '⭐'.repeat(Math.round(averageRating)), inline: true })
            .setColor(0x00ff00)
            .setTimestamp()
            .setFooter({ text: `ID: ${user.id}` });
        if (vouches.length > 0) {
            const recentVouches = vouches.slice(-3).reverse();
            const vouchList = recentVouches.map((vouch) => `⭐${vouch.rating}/5 - ${vouch.comment.substring(0, 50)}${vouch.comment.length > 50 ? '...' : ''}`).join('\n');
            embed.addFields({ name: 'Recent Vouches', value: vouchList || 'No vouches yet' });
        }
        await interaction.reply({ embeds: [embed] });
    }
};
//# sourceMappingURL=profile.js.map