"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
exports.default = {
    data: new discord_js_1.SlashCommandBuilder()
        .setName('avatar')
        .setDescription('Get a user\'s avatar')
        .addUserOption(option => option.setName('user')
        .setDescription('User to get avatar for')
        .setRequired(false)),
    async execute(interaction, client) {
        const user = (interaction.options.getUser('user') || interaction.user);
        const avatarURL = user.displayAvatarURL({ size: 4096 });
        const embed = new discord_js_1.EmbedBuilder()
            .setTitle(`${user.tag}'s Avatar`)
            .setImage(avatarURL)
            .setColor(0x00ff00)
            .setTimestamp()
            .setFooter({ text: `ID: ${user.id}` });
        await interaction.reply({ embeds: [embed] });
    }
};
//# sourceMappingURL=avatar.js.map