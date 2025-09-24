"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
exports.default = {
    data: new discord_js_1.SlashCommandBuilder()
        .setName('vouch')
        .setDescription('Give a vouch to another user')
        .addUserOption(option => option.setName('user')
        .setDescription('User to vouch for')
        .setRequired(true))
        .addIntegerOption(option => option.setName('rating')
        .setDescription('Rating from 1-5 stars')
        .setRequired(true)
        .setMinValue(1)
        .setMaxValue(5))
        .addStringOption(option => option.setName('comment')
        .setDescription('Comment about the user')
        .setRequired(false)),
    async execute(interaction, client) {
        const user = interaction.options.getUser('user');
        const rating = interaction.options.get('rating')?.value;
        const comment = interaction.options.get('comment')?.value || 'No comment provided';
        if (user.id === interaction.user.id) {
            const embed = new discord_js_1.EmbedBuilder()
                .setTitle('❌ Error')
                .setDescription('You cannot vouch for yourself!')
                .setColor(0xff0000)
                .setTimestamp();
            return await interaction.reply({ embeds: [embed], ephemeral: true });
        }
        try {
            const vouch = await client.vouchManager.createVouch(interaction.user.id, user.id, rating, comment);
            await client.vouchManager.sendVouchEmbed(vouch);
            const embed = new discord_js_1.EmbedBuilder()
                .setTitle('✅ Vouch Created')
                .setDescription(`Successfully vouched for ${user.tag} with ${rating} star${rating > 1 ? 's' : ''}!`)
                .setColor(0x00ff00)
                .setTimestamp();
            await interaction.reply({ embeds: [embed], ephemeral: true });
        }
        catch (error) {
            console.error('Error creating vouch:', error);
            const embed = new discord_js_1.EmbedBuilder()
                .setTitle('❌ Error')
                .setDescription('Failed to create vouch. Please try again later.')
                .setColor(0xff0000)
                .setTimestamp();
            await interaction.reply({ embeds: [embed], ephemeral: true });
        }
    }
};
//# sourceMappingURL=vouch.js.map