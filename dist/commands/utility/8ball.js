"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
exports.default = {
    data: new discord_js_1.SlashCommandBuilder()
        .setName('8ball')
        .setDescription('Ask the magic 8-ball a question')
        .addStringOption(option => option.setName('question')
        .setDescription('Your question for the 8-ball')
        .setRequired(true)),
    async execute(interaction, client) {
        const question = interaction.options.get('question')?.value;
        const responses = [
            'It is certain.',
            'It is decidedly so.',
            'Without a doubt.',
            'Yes definitely.',
            'You may rely on it.',
            'As I see it, yes.',
            'Most likely.',
            'Outlook good.',
            'Yes.',
            'Signs point to yes.',
            'Reply hazy, try again.',
            'Ask again later.',
            'Better not tell you now.',
            'Cannot predict now.',
            'Concentrate and ask again.',
            'Don\'t count on it.',
            'My reply is no.',
            'My sources say no.',
            'Outlook not so good.',
            'Very doubtful.'
        ];
        const response = responses[Math.floor(Math.random() * responses.length)];
        const embed = new discord_js_1.EmbedBuilder()
            .setTitle('🎱 Magic 8-Ball')
            .addFields({ name: 'Question', value: question }, { name: 'Answer', value: response })
            .setColor(0x00ff00)
            .setTimestamp();
        await interaction.reply({ embeds: [embed] });
    }
};
//# sourceMappingURL=8ball.js.map