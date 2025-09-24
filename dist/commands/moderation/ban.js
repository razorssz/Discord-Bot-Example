"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
exports.default = {
    data: new discord_js_1.SlashCommandBuilder()
        .setName('ban')
        .setDescription('Ban a user from the server')
        .addUserOption(option => option.setName('user')
        .setDescription('User to ban')
        .setRequired(true))
        .addStringOption(option => option.setName('reason')
        .setDescription('Reason for the ban')
        .setRequired(false))
        .setDefaultMemberPermissions(discord_js_1.PermissionFlagsBits.BanMembers),
    async execute(interaction, client) {
        const user = interaction.options.getUser('user');
        const reason = interaction.options.get('reason')?.value || 'No reason provided';
        if (!user) {
            const embed = new discord_js_1.EmbedBuilder()
                .setTitle('❌ Error')
                .setDescription('User not found!')
                .setColor(0xff0000)
                .setTimestamp();
            return await interaction.reply({ embeds: [embed], ephemeral: true });
        }
        try {
            const member = interaction.guild?.members.cache.get(user.id);
            if (member) {
                await member.ban({ reason });
            }
            else {
                await interaction.guild?.members.ban(user, { reason });
            }
            const embed = new discord_js_1.EmbedBuilder()
                .setTitle('🔨 User Banned')
                .addFields({ name: 'User', value: user.tag, inline: true }, { name: 'Reason', value: reason, inline: true }, { name: 'Moderator', value: interaction.user.tag, inline: true })
                .setColor(0xff0000)
                .setTimestamp();
            await interaction.reply({ embeds: [embed] });
        }
        catch (error) {
            console.error('Error banning user:', error);
            const embed = new discord_js_1.EmbedBuilder()
                .setTitle('❌ Error')
                .setDescription('Failed to ban user. Check my permissions.')
                .setColor(0xff0000)
                .setTimestamp();
            await interaction.reply({ embeds: [embed], ephemeral: true });
        }
    }
};
//# sourceMappingURL=ban.js.map