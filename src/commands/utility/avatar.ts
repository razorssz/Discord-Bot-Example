import { SlashCommandBuilder, ChatInputCommandInteraction, EmbedBuilder, User } from 'discord.js';
import { Command } from '../../types/Command';

export default {
    data: new SlashCommandBuilder()
        .setName('avatar')
        .setDescription('Get a user\'s avatar')
        .addUserOption(option =>
            option.setName('user')
                .setDescription('User to get avatar for')
                .setRequired(false)
        ),
    async execute(interaction: ChatInputCommandInteraction, client: any) {
        const user = (interaction.options.getUser('user') || interaction.user) as User;
        const avatarURL = user.displayAvatarURL({ size: 4096 });

        const embed = new EmbedBuilder()
            .setTitle(`${user.tag}'s Avatar`)
            .setImage(avatarURL)
            .setColor(0x00ff00)
            .setTimestamp()
            .setFooter({ text: `ID: ${user.id}` });

        await interaction.reply({ embeds: [embed] });
    }
} as Command;

