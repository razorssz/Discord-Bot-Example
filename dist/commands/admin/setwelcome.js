"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
exports.default = {
    data: new discord_js_1.SlashCommandBuilder()
        .setName('setwelcome')
        .setDescription('Set a custom welcome message for a user')
        .addUserOption(option => option.setName('user')
        .setDescription('User to set welcome message for')
        .setRequired(true))
        .addStringOption(option => option.setName('message')
        .setDescription('Custom welcome message')
        .setRequired(true))
        .setDefaultMemberPermissions(discord_js_1.PermissionFlagsBits.Administrator),
    async execute(interaction, client) {
        const user = interaction.options.getUser('user');
        const message = interaction.options.get('message')?.value;
        if (!user) {
            const embed = new discord_js_1.EmbedBuilder()
                .setTitle('❌ Error')
                .setDescription('User not found!')
                .setColor(0xff0000)
                .setTimestamp();
            return await interaction.reply({ embeds: [embed], ephemeral: true });
        }
        try {
            await client.welcomeManager.setWelcomeMessage(user.id, message);
            const embed = new discord_js_1.EmbedBuilder()
                .setTitle('✅ Welcome Message Set')
                .setDescription(`Custom welcome message set for ${user.tag}`)
                .addFields({ name: 'Message', value: message })
                .setColor(0x00ff00)
                .setTimestamp();
            await interaction.reply({ embeds: [embed] });
        }
        catch (error) {
            console.error('Error setting welcome message:', error);
            const embed = new discord_js_1.EmbedBuilder()
                .setTitle('❌ Error')
                .setDescription('Failed to set welcome message. Please try again.')
                .setColor(0xff0000)
                .setTimestamp();
            await interaction.reply({ embeds: [embed], ephemeral: true });
        }
    }
};
//# sourceMappingURL=setwelcome.js.map