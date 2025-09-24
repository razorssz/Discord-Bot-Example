"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
exports.default = {
    data: new discord_js_1.SlashCommandBuilder()
        .setName('timeout')
        .setDescription('Timeout a user')
        .addUserOption(option => option.setName('user')
        .setDescription('User to timeout')
        .setRequired(true))
        .addIntegerOption(option => option.setName('duration')
        .setDescription('Duration in minutes')
        .setRequired(true)
        .setMinValue(1)
        .setMaxValue(10080))
        .addStringOption(option => option.setName('reason')
        .setDescription('Reason for the timeout')
        .setRequired(false))
        .setDefaultMemberPermissions(discord_js_1.PermissionFlagsBits.ModerateMembers),
    async execute(interaction, client) {
        const user = interaction.options.getUser('user');
        const duration = interaction.options.get('duration')?.value;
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
            if (!member) {
                const embed = new discord_js_1.EmbedBuilder()
                    .setTitle('❌ Error')
                    .setDescription('User is not in this server!')
                    .setColor(0xff0000)
                    .setTimestamp();
                return await interaction.reply({ embeds: [embed], ephemeral: true });
            }
            const timeoutDuration = duration * 60 * 1000;
            await member.timeout(timeoutDuration, reason);
            const embed = new discord_js_1.EmbedBuilder()
                .setTitle('⏰ User Timed Out')
                .addFields({ name: 'User', value: user.tag, inline: true }, { name: 'Duration', value: `${duration} minutes`, inline: true }, { name: 'Reason', value: reason, inline: true }, { name: 'Moderator', value: interaction.user.tag, inline: true })
                .setColor(0xffa500)
                .setTimestamp();
            await interaction.reply({ embeds: [embed] });
        }
        catch (error) {
            console.error('Error timing out user:', error);
            const embed = new discord_js_1.EmbedBuilder()
                .setTitle('❌ Error')
                .setDescription('Failed to timeout user. Check my permissions.')
                .setColor(0xff0000)
                .setTimestamp();
            await interaction.reply({ embeds: [embed], ephemeral: true });
        }
    }
};
//# sourceMappingURL=timeout.js.map