"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
exports.default = {
    data: new discord_js_1.SlashCommandBuilder()
        .setName('verifyvouch')
        .setDescription('Verify or unverify a vouch')
        .addStringOption(option => option.setName('vouchid')
        .setDescription('Vouch ID to verify')
        .setRequired(true))
        .addBooleanOption(option => option.setName('verified')
        .setDescription('Whether to verify or unverify the vouch')
        .setRequired(true))
        .setDefaultMemberPermissions(discord_js_1.PermissionFlagsBits.ModerateMembers),
    async execute(interaction, client) {
        const vouchId = interaction.options.get('vouchid')?.value;
        const verified = interaction.options.get('verified')?.value;
        try {
            const vouch = client.vouchManager.getVouchById(vouchId);
            if (!vouch) {
                const embed = new discord_js_1.EmbedBuilder()
                    .setTitle('❌ Error')
                    .setDescription('Vouch not found!')
                    .setColor(0xff0000)
                    .setTimestamp();
                return await interaction.reply({ embeds: [embed], ephemeral: true });
            }
            await client.vouchManager.verifyVouch(vouchId, verified);
            const embed = new discord_js_1.EmbedBuilder()
                .setTitle('✅ Vouch Updated')
                .setDescription(`Vouch ${verified ? 'verified' : 'unverified'} successfully`)
                .addFields({ name: 'Vouch ID', value: vouchId, inline: true }, { name: 'Status', value: verified ? 'Verified' : 'Unverified', inline: true })
                .setColor(verified ? 0x00ff00 : 0xffa500)
                .setTimestamp();
            await interaction.reply({ embeds: [embed] });
        }
        catch (error) {
            console.error('Error verifying vouch:', error);
            const embed = new discord_js_1.EmbedBuilder()
                .setTitle('❌ Error')
                .setDescription('Failed to verify vouch. Please try again.')
                .setColor(0xff0000)
                .setTimestamp();
            await interaction.reply({ embeds: [embed], ephemeral: true });
        }
    }
};
//# sourceMappingURL=verifyvouch.js.map