# Discord Bot

A comprehensive Discord bot built with TypeScript featuring welcome messages, ticket system, vouch system, moderation tools, and utility commands.

## Features

### 🎉 Welcome System
- Custom embed welcome messages for new members
- Per-user customizable welcome messages
- Automatic goodbye messages for leaving members
- Member count tracking

### 🎫 Ticket System
- Create support tickets with custom reasons
- Automatic channel creation with proper permissions
- Ticket logging and message tracking
- Staff-only ticket closing functionality
- Button-based ticket management

### ⭐ Vouch System
- Rate users with 1-5 stars
- Add comments to vouches
- View user profiles with vouch statistics
- Admin verification system for vouches
- Average rating calculations

### 🔨 Moderation Tools
- Ban users with reason logging
- Kick users with reason logging
- Timeout users (1 minute to 1 week)
- Permission-based command access

### 🛠️ Utility Commands
- Server information display
- User information display
- Avatar display
- Ping/latency checking
- Magic 8-ball responses

### 👑 Admin Commands
- Set custom welcome messages per user
- Verify/unverify vouches
- Full administrative control

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd discord-bot
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `env.example`:
```bash
cp env.example .env
```

4. Fill in your bot credentials in `.env`:
```
DISCORD_TOKEN=your_bot_token_here
CLIENT_ID=your_client_id_here
GUILD_ID=your_guild_id_here
WELCOME_CHANNEL_ID=your_welcome_channel_id_here
TICKET_CATEGORY_ID=your_ticket_category_id_here
LOG_CHANNEL_ID=your_log_channel_id_here
```

## Setup

1. Create a Discord application at https://discord.com/developers/applications
2. Create a bot and copy the token
3. Get your client ID from the application page
4. Invite the bot to your server with necessary permissions:
   - Send Messages
   - Manage Channels
   - Manage Messages
   - Ban Members
   - Kick Members
   - Moderate Members
   - View Channels
   - Read Message History

## Usage

### Building and Running

1. Build the TypeScript code:
```bash
npm run build
```

2. Deploy slash commands:
```bash
npm run build
node dist/deploy-commands.js
```

3. Start the bot:
```bash
npm start
```

### Development

For development with auto-reload:
```bash
npm run dev
```

For watching TypeScript changes:
```bash
npm run watch
```

## Commands

### Ticket Commands
- `/ticket <reason>` - Create a support ticket
- `/close` - Close the current ticket (staff only)

### Vouch Commands
- `/vouch <user> <rating> [comment]` - Give a vouch to a user
- `/profile [user]` - View a user's vouch profile

### Moderation Commands
- `/ban <user> [reason]` - Ban a user (staff only)
- `/kick <user> [reason]` - Kick a user (staff only)
- `/timeout <user> <duration> [reason]` - Timeout a user (staff only)

### Utility Commands
- `/ping` - Check bot latency
- `/serverinfo` - Get server information
- `/userinfo [user]` - Get user information
- `/avatar [user]` - Get user's avatar
- `/8ball <question>` - Ask the magic 8-ball

### Admin Commands
- `/setwelcome <user> <message>` - Set custom welcome message (admin only)
- `/verifyvouch <vouchid> <verified>` - Verify/unverify a vouch (staff only)

## Data Storage

The bot stores data in JSON files in the `data/` directory:
- `tickets.json` - Ticket information and messages
- `welcome_messages.json` - Custom welcome messages per user
- `vouches.json` - Vouch data and ratings

## Permissions

The bot requires the following permissions:
- `Send Messages` - To send responses
- `Manage Channels` - To create ticket channels
- `Manage Messages` - For moderation commands
- `Ban Members` - For ban command
- `Kick Members` - For kick command
- `Moderate Members` - For timeout command
- `View Channels` - To access channels
- `Read Message History` - To read messages

## Configuration

### Environment Variables
- `DISCORD_TOKEN` - Your bot token
- `CLIENT_ID` - Your application client ID
- `GUILD_ID` - Your server ID (for guild commands)
- `WELCOME_CHANNEL_ID` - Channel for welcome/goodbye messages
- `TICKET_CATEGORY_ID` - Category for ticket channels
- `LOG_CHANNEL_ID` - Channel for logging events

### Channel Setup
1. Create a welcome channel for member join/leave messages
2. Create a category for ticket channels
3. Create a log channel for bot events
4. Set the appropriate channel IDs in your `.env` file

## Features in Detail

### Welcome System
- Automatically sends welcome messages when users join
- Supports custom messages per user via admin commands
- Displays user information, account creation date, and member count
- Sends goodbye messages when users leave

### Ticket System
- Creates private channels for each ticket
- Logs all messages in tickets for staff review
- Provides close button for easy ticket management
- Tracks ticket status and creation time

### Vouch System
- Allows users to rate others with 1-5 stars
- Supports comments for detailed feedback
- Calculates average ratings automatically
- Admin verification system for quality control

### Moderation
- Comprehensive moderation tools with reason logging
- Permission-based access control
- Audit trail for all moderation actions
- Timeout functionality with flexible duration

## Troubleshooting

### Common Issues

1. **Bot not responding to commands**
   - Ensure the bot has proper permissions
   - Check that slash commands are deployed
   - Verify the bot token is correct

2. **Ticket system not working**
   - Check that `TICKET_CATEGORY_ID` is set correctly
   - Ensure the bot can create channels in the category
   - Verify channel permissions

3. **Welcome messages not sending**
   - Check that `WELCOME_CHANNEL_ID` is set correctly
   - Ensure the bot can send messages in the welcome channel
   - Verify the bot has access to the channel

### Logs
Check the console output for error messages. The bot logs all important events and errors.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, create a ticket using the `/ticket` command or contact the bot administrators.
