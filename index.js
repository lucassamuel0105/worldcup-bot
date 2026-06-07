require('dotenv').config();
const { Client, GatewayIntentBits, EmbedBuilder, SlashCommandBuilder, REST, Routes } = require('discord.js');
const schedule = require('node-schedule');
const { getUpcomingMatches, getTodayMatches, getMatchesByDate } = require('./matches');

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

// ─── Slash Commands Definition ────────────────────────────────────────────────
const commands = [
  new SlashCommandBuilder()
    .setName('wc-today')
    .setDescription('Show all World Cup matches today'),

  new SlashCommandBuilder()
    .setName('wc-upcoming')
    .setDescription('Show upcoming World Cup matches')
    .addIntegerOption(opt =>
      opt.setName('days')
        .setDescription('Number of days ahead (default: 3)')
        .setMinValue(1)
        .setMaxValue(7)),

  new SlashCommandBuilder()
    .setName('wc-schedule')
    .setDescription('Show matches for a specific date (YYYY-MM-DD)')
    .addStringOption(opt =>
      opt.setName('date')
        .setDescription('Date in YYYY-MM-DD format')
        .setRequired(true)),

  new SlashCommandBuilder()
    .setName('wc-set-channel')
    .setDescription('Set this channel for daily World Cup notifications')
    .setDefaultMemberPermissions(0x8), // ADMINISTRATOR only

  new SlashCommandBuilder()
    .setName('wc-timezone')
    .setDescription('Set your preferred timezone for match times')
    .addStringOption(opt =>
      opt.setName('tz')
        .setDescription('Timezone (e.g. America/Sao_Paulo, Europe/London, US/Eastern)')
        .setRequired(true)),
].map(cmd => cmd.toJSON());

// ─── Register Commands ────────────────────────────────────────────────────────
async function registerCommands() {
  const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);
  try {
    console.log('⚙️  Registering slash commands...');
    await rest.put(Routes.applicationCommands(process.env.CLIENT_ID), { body: commands });
    console.log('✅ Slash commands registered.');
  } catch (err) {
    console.error('Failed to register commands:', err);
  }
}

// ─── Guild Config Store (in-memory; swap for a DB in production) ──────────────
const guildConfig = {}; // { guildId: { channelId, timezone } }

function getConfig(guildId) {
  return guildConfig[guildId] || { channelId: null, timezone: 'America/Sao_Paulo' };
}

// ─── Embed Builders ───────────────────────────────────────────────────────────
const FLAG = {
  'Brazil': '🇧🇷', 'Argentina': '🇦🇷', 'France': '🇫🇷', 'England': '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
  'Spain': '🇪🇸', 'Germany': '🇩🇪', 'Portugal': '🇵🇹', 'Netherlands': '🇳🇱',
  'USA': '🇺🇸', 'Mexico': '🇲🇽', 'Canada': '🇨🇦', 'Morocco': '🇲🇦',
  'Japan': '🇯🇵', 'South Korea': '🇰🇷', 'Australia': '🇦🇺', 'Uruguay': '🇺🇾',
  'Colombia': '🇨🇴', 'Ecuador': '🇪🇨', 'Senegal': '🇸🇳', 'Norway': '🇳🇴',
  'Italy': '🇮🇹', 'Croatia': '🇭🇷', 'Poland': '🇵🇱', 'Switzerland': '🇨🇭',
  'Belgium': '🇧🇪', 'Denmark': '🇩🇰', 'Sweden': '🇸🇪', 'Ukraine': '🇺🇦',
  'Serbia': '🇷🇸', 'Czechia': '🇨🇿', 'Austria': '🇦🇹', 'Turkey': '🇹🇷',
  'South Africa': '🇿🇦', 'Paraguay': '🇵🇾', 'Panama': '🇵🇦', 'Saudi Arabia': '🇸🇦',
  'Qatar': '🇶🇦', 'Iran': '🇮🇷', 'Iraq': '🇮🇶', 'Cameroon': '🇨🇲',
  'Côte d\'Ivoire': '🇨🇮', 'Mali': '🇲🇱', 'DR Congo': '🇨🇩', 'Ghana': '🇬🇭',
  'Tunisia': '🇹🇳', 'Algeria': '🇩🇿', 'Egypt': '🇪🇬', 'Nigeria': '🇳🇬',
  'Venezuela': '🇻🇪', 'Chile': '🇨🇱', 'Peru': '🇵🇪', 'Bolivia': '🇧🇴',
  'Bosnia and Herzegovina': '🇧🇦', 'Slovakia': '🇸🇰', 'Romania': '🇷🇴',
  'Scotland': '🏴󠁧󠁢󠁳󠁣󠁴󠁿', 'Wales': '🏴󠁧󠁢󠁷󠁬󠁳󠁿', 'Hungary': '🇭🇺', 'Greece': '🇬🇷',
  'New Zealand': '🇳🇿', 'Uzbekistan': '🇺🇿', 'Cabo Verde': '🇨🇻', 'Haiti': '🇭🇹',
};

function teamDisplay(name) {
  const flag = FLAG[name] || '🏳️';
  return `${flag} **${name}**`;
}

function formatMatchTime(isoDate, timezone) {
  const d = new Date(isoDate);
  return d.toLocaleTimeString('en-US', {
    timeZone: timezone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

function formatMatchDate(isoDate, timezone) {
  const d = new Date(isoDate);
  return d.toLocaleDateString('en-GB', {
    timeZone: timezone,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

function stageColor(stage) {
  if (stage.includes('Group')) return 0x3b82f6;        // blue
  if (stage.includes('Round of 32')) return 0xf59e0b;  // amber
  if (stage.includes('Round of 16')) return 0xf97316;  // orange
  if (stage.includes('Quarter')) return 0xef4444;      // red
  if (stage.includes('Semi')) return 0xa855f7;         // purple
  if (stage.includes('Final')) return 0xfbbf24;        // gold
  return 0x22c55e;
}

function buildMatchEmbed(matches, title, timezone) {
  const embed = new EmbedBuilder()
    .setTitle(`⚽ ${title}`)
    .setColor(0xfbbf24)
    .setFooter({ text: `Times shown in ${timezone} • FIFA World Cup 2026™` })
    .setTimestamp();

  if (matches.length === 0) {
    embed.setDescription('No matches scheduled for this period.');
    return embed;
  }

  // Group by date
  const byDate = {};
  for (const m of matches) {
    const dateKey = formatMatchDate(m.date, timezone);
    if (!byDate[dateKey]) byDate[dateKey] = [];
    byDate[dateKey].push(m);
  }

  for (const [date, dayMatches] of Object.entries(byDate)) {
    const lines = dayMatches.map(m => {
      const time = formatMatchTime(m.date, timezone);
      const home = teamDisplay(m.home);
      const away = teamDisplay(m.away);
      const venue = m.venue ? ` · 📍 ${m.venue}` : '';
      const stage = m.stage ? ` · *${m.stage}*` : '';
      return `\`${time}\`  ${home} vs ${away}${stage}${venue}`;
    }).join('\n');

    embed.addFields({ name: `📅 ${date}`, value: lines });
  }

  return embed;
}

// ─── Interaction Handler ──────────────────────────────────────────────────────
client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  const { commandName, guildId } = interaction;
  const config = getConfig(guildId);
  const tz = config.timezone;

  if (commandName === 'wc-today') {
    await interaction.deferReply();
    const matches = getTodayMatches(tz);
    const title = matches.length
      ? `Today's World Cup Matches`
      : `No World Cup Matches Today`;
    const embed = buildMatchEmbed(matches, title, tz);
    await interaction.editReply({ embeds: [embed] });
  }

  else if (commandName === 'wc-upcoming') {
    await interaction.deferReply();
    const days = interaction.options.getInteger('days') || 3;
    const matches = getUpcomingMatches(days, tz);
    const embed = buildMatchEmbed(matches, `Upcoming Matches (Next ${days} days)`, tz);
    await interaction.editReply({ embeds: [embed] });
  }

  else if (commandName === 'wc-schedule') {
    await interaction.deferReply();
    const dateStr = interaction.options.getString('date');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
      return interaction.editReply('❌ Invalid date format. Use YYYY-MM-DD (e.g. 2026-06-14)');
    }
    const matches = getMatchesByDate(dateStr, tz);
    const embed = buildMatchEmbed(matches, `Matches on ${dateStr}`, tz);
    await interaction.editReply({ embeds: [embed] });
  }

  else if (commandName === 'wc-set-channel') {
    if (!guildConfig[guildId]) guildConfig[guildId] = {};
    guildConfig[guildId].channelId = interaction.channelId;
    await interaction.reply({
      content: `✅ This channel will now receive daily World Cup match notifications every morning at **08:00** (${tz})!`,
      ephemeral: true,
    });
  }

  else if (commandName === 'wc-timezone') {
    const tz = interaction.options.getString('tz');
    // Basic validation
    try {
      new Date().toLocaleString('en-US', { timeZone: tz });
    } catch {
      return interaction.reply({ content: `❌ Invalid timezone. Try something like \`America/Sao_Paulo\`, \`Europe/London\`, or \`US/Eastern\`.`, ephemeral: true });
    }
    if (!guildConfig[guildId]) guildConfig[guildId] = {};
    guildConfig[guildId].timezone = tz;
    await interaction.reply({ content: `✅ Timezone set to **${tz}**`, ephemeral: true });
  }
});

// ─── Daily Notification Scheduler ────────────────────────────────────────────
// Fires every day at 08:00 UTC — adjust per guild timezone below
schedule.scheduleJob('0 8 * * *', async () => {
  for (const [guildId, config] of Object.entries(guildConfig)) {
    if (!config.channelId) continue;
    try {
      const channel = await client.channels.fetch(config.channelId);
      if (!channel) continue;
      const tz = config.timezone || 'America/Sao_Paulo';
      const matches = getTodayMatches(tz);
      const title = matches.length
        ? `Good morning! Today's World Cup Matches 🌅`
        : `Good morning! No World Cup matches today ☕`;
      const embed = buildMatchEmbed(matches, title, tz);
      await channel.send({ embeds: [embed] });
    } catch (e) {
      console.error(`Failed to send daily update to guild ${guildId}:`, e.message);
    }
  }
});

// ─── Match Reminder Scheduler (1 hour before each match) ─────────────────────
function scheduleMatchReminders() {
  const { getAllMatches } = require('./matches');
  const allMatches = getAllMatches();
  for (const match of allMatches) {
    const matchTime = new Date(match.date);
    const reminderTime = new Date(matchTime.getTime() - 60 * 60 * 1000); // 1hr before
    if (reminderTime <= new Date()) continue; // skip past matches

    schedule.scheduleJob(reminderTime, async () => {
      for (const [guildId, config] of Object.entries(guildConfig)) {
        if (!config.channelId) continue;
        try {
          const channel = await client.channels.fetch(config.channelId);
          if (!channel) continue;
          const tz = config.timezone || 'America/Sao_Paulo';
          const time = formatMatchTime(match.date, tz);
          const embed = new EmbedBuilder()
            .setTitle('⏰ Match Reminder — Kickoff in 1 Hour!')
            .setColor(stageColor(match.stage))
            .addFields({
              name: `${teamDisplay(match.home)}  vs  ${teamDisplay(match.away)}`,
              value: `🕐 Kickoff: **${time}** (${tz})\n📍 ${match.venue}\n🏆 ${match.stage}`,
            })
            .setFooter({ text: 'FIFA World Cup 2026™' });
          await channel.send({ embeds: [embed] });
        } catch (e) {
          console.error(`Reminder failed for guild ${guildId}:`, e.message);
        }
      }
    });
  }
  console.log(`⏰ Scheduled reminders for ${allMatches.filter(m => new Date(m.date) > new Date()).length} upcoming matches.`);
}

// ─── Bot Ready ────────────────────────────────────────────────────────────────
client.once('ready', async () => {
  console.log(`\n🤖 Logged in as ${client.user.tag}`);
  console.log(`📋 Serving ${client.guilds.cache.size} server(s)\n`);
  await registerCommands();
  scheduleMatchReminders();
});

client.login(process.env.DISCORD_TOKEN);
