"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
exports.default = {
    data: new discord_js_1.SlashCommandBuilder()
        .setName('userinfo')
        .setDescription('Get information about a user')
        .addUserOption(option => option.setName('user')
        .setDescription('User to get info for')
        .setRequired(false)),
    async execute(interaction, client) {
        const user = (interaction.options.getUser('user') || interaction.user);
        const member = interaction.guild?.members.cache.get(user.id);
        const embed = new discord_js_1.EmbedBuilder()
            .setTitle(`👤 ${user.tag}`)
            .setThumbnail(user.displayAvatarURL())
            .addFields({ name: 'Username', value: user.username, inline: true }, { name: 'Discriminator', value: user.discriminator, inline: true }, { name: 'ID', value: user.id, inline: true }, { name: 'Account Created', value: `<t:${Math.floor(user.createdTimestamp / 1000)}:R>`, inline: true }, { name: 'Bot', value: user.bot ? 'Yes' : 'No', inline: true })
            .setColor(0x00ff00)
            .setTimestamp();
        if (member) {
            embed.addFields({ name: 'Joined Server', value: `<t:${Math.floor(member.joinedTimestamp / 1000)}:R>`, inline: true }, { name: 'Nickname', value: member.nickname || 'None', inline: true }, { name: 'Roles', value: member.roles.cache.size.toString(), inline: true });
        }
        await interaction.reply({ embeds: [embed] });
    }
};
//# sourceMappingURL=userinfo.js.map