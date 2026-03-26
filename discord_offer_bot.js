import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ChannelType,
  Client,
  EmbedBuilder,
  GatewayIntentBits,
  PermissionsBitField,
  REST,
  Routes,
  SlashCommandBuilder,
} from 'discord.js';

// =========================
// KONFIGURACJA
// =========================
const config = {
  token: process.env.TOKEN,
  clientId: '1486515350806859786',
  guildId: '1409188722640945192',

  supportRoleId: '1409194225844621322',
  ticketCategoryId: '1486526374674956348',
  ticketLogChannelId: 'WSTAW_TUTAJ_ID_KANALU_LOGOW',

  // Dostępne opcje: 'pl' albo 'en'
  defaultLanguage: 'pl',

  offer: {
    tosChannelId: 'WSTAW_TUTAJ_ID_KANALU_TOS',
    price: '50 EUR (~58 USD)',
    length: '~3 godziny / ~3 hours (zależnie od sprzętu i internetu)',
    bookingTextPl:
      'Napisz prywatnie albo kliknij przycisk poniżej, aby otworzyć ticket i wysłać specyfikację komputera.',
    bookingTextEn:
      'Send a DM or click the button below to open a ticket and send your PC specifications.',
    includesPl: [
      'Świeża, customowa instalacja Windowsa',
      'Tweaki Windowsa',
      'Odblokowanie ukrytych opcji BIOS (SCEWIN) i konfiguracja wizualna',
      'Overclock CPU (wymaga dobrego chłodzenia)',
      'Timingi RAM i overclock kości',
      'Overclock GPU',
      'Pełny stress test sprzętu dla potwierdzenia stabilności',
    ],
    includesEn: [
      'Fresh Custom Windows Installation',
      'Windows Tweaks',
      'BIOS Hidden (SCEWIN) & Visual Configuration',
      'CPU Overclock (requires good cooler)',
      'RAM Timings Work & Sticks Overclock',
      'GPU Overclock',
      'Full Hardware Stress Test to ensure stability',
    ],
  },
};

const translations = {
  pl: {
    offerTitle: 'PC Optymalizacja i Overclocking',
    readTos: 'Przeczytaj regulamin przed zakupem',
    price: 'Cena',
    length: 'Czas',
    serviceIncludes: 'Usługa zawiera',
    howToBook: 'Jak zamówić',
    openTicket: 'Otwórz Ticket',
    closeTicket: 'Zamknij Ticket',
    ticketCreated: 'Gotowe — utworzyłem ticket:',
    ticketAlreadyExists: 'Masz już otwarty ticket:',
    ticketOnlyText: 'To działa tylko na kanale tekstowym.',
    notTicket: 'Ten kanał nie wygląda na ticket.',
    closingTicket: 'Zamykam ticket za 5 sekund...',
    offerSent: 'Panel oferty został wysłany.',
    genericError: 'Wystąpił błąd podczas wykonywania akcji.',
    newTicket: 'Nowy Ticket',
    ticketIntro: 'Cześć {user}, opisz tutaj czego potrzebujesz.',
    sendBestInfo: 'Wyślij najlepiej od razu:',
    spec1: '• specyfikację komputera',
    spec2: '• model CPU / GPU / RAM',
    spec3: '• chłodzenie',
    spec4: '• wersję Windowsa',
    spec5: '• czego dokładnie oczekujesz',
    cmdOffer: 'Wysyła panel oferty z przyciskiem ticketu',
    cmdClose: 'Zamyka aktualny ticket',
  },
  en: {
    offerTitle: 'PC Optimization & Overclocking Service',
    readTos: 'Read the TOS before buying',
    price: 'Price',
    length: 'Length',
    serviceIncludes: 'Service includes',
    howToBook: 'How to book',
    openTicket: 'Open Ticket',
    closeTicket: 'Close Ticket',
    ticketCreated: 'Done — I created a ticket:',
    ticketAlreadyExists: 'You already have an open ticket:',
    ticketOnlyText: 'This only works in a text channel.',
    notTicket: 'This channel does not look like a ticket.',
    closingTicket: 'Closing the ticket in 5 seconds...',
    offerSent: 'Offer panel has been sent.',
    genericError: 'An error occurred while processing the action.',
    newTicket: 'New Ticket',
    ticketIntro: 'Hi {user}, describe what you need here.',
    sendBestInfo: 'Please send these details right away if possible:',
    spec1: '• your PC specifications',
    spec2: '• CPU / GPU / RAM model',
    spec3: '• cooling solution',
    spec4: '• Windows version',
    spec5: '• what exactly you expect',
    cmdOffer: 'Sends the offer panel with a ticket button',
    cmdClose: 'Closes the current ticket',
  },
};

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMembers,
  ],
});

function getLang(lang) {
  return translations[lang] || translations[config.defaultLanguage] || translations.pl;
}

function buildOfferEmbed(guild, langKey) {
  if (langKey === 'pl') {
    return new EmbedBuilder()
      .setColor(0x2b2d31)
      .setTitle('📦 Pakiet Optymalizacji / Tweaks Pack')
      .setDescription(
`🛠️ **Zawartość pakietu:**

⚡ **CPU Boost**
• Optymalizacje zwiększające wydajność procesora

🚀 **Opti Mods**
• Zaawansowane modyfikacje systemu

🖥️ **OPTI+MOV**
• Tweaki pod płynność i responsywność

📦 **Pack 1 & Pack 2**
• Dodatkowe zestawy optymalizacji

⚙️ **PACK REGEDIT**
• Zmiany w rejestrze Windows

💎 **Premium Tweaks**
• Najmocniejsze optymalizacje

🔧 **PTI**
• Narzędzia i konfiguracje systemowe

🎮 **Smooth Game**
• Optymalizacja pod gry (FPS, input lag)

🧩 **Tweaks 1**
• Podstawowe usprawnienia

---

🔥 **Efekt:**
• Więcej FPS
• Mniejszy lag
• Lepsza wydajność`
      )
      .setFooter({ text: guild.name });
  }

  if (langKey === 'en') {
    return new EmbedBuilder()
      .setColor(0x2b2d31)
      .setTitle('📦 Optimization / Tweaks Pack')
      .setDescription(
`🛠️ **Package Includes:**

⚡ **CPU Boost**
• Optimizations to improve CPU performance

🚀 **Opti Mods**
• Advanced system performance tweaks

🖥️ **OPTI+MOV**
• Smoothness & responsiveness tweaks

📦 **Pack 1 & Pack 2**
• Additional optimization bundles

⚙️ **PACK REGEDIT**
• Windows registry optimizations

💎 **Premium Tweaks**
• High-end advanced tweaks

🔧 **PTI**
• Extra tools & configurations

🎮 **Smooth Game**
• Gaming optimization (FPS, input lag)

🧩 **Tweaks 1**
• Basic system improvements

---

🔥 **Result:**
• More FPS
• Less lag
• Better performance`
      )
      .setFooter({ text: guild.name });
  }

  return new EmbedBuilder()
    .setColor(0x2b2d31)
    .setTitle('📦 Tweaks Pack')
    .setDescription('Brak wybranego języka.')
    .setFooter({ text: guild.name });
}

function buildLanguageButtons() {
  return new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId('send_offer_pl')
      .setLabel('Polski')
      .setStyle(ButtonStyle.Secondary)
      .setEmoji('🇵🇱'),
    new ButtonBuilder()
      .setCustomId('send_offer_en')
      .setLabel('English')
      .setStyle(ButtonStyle.Secondary)
      .setEmoji('🇬🇧')
  );
}

function buildTicketButtons(langKey) {
  const t = getLang(langKey);
  return new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId(`open_ticket_${langKey}`)
      .setLabel(t.openTicket)
      .setStyle(ButtonStyle.Primary)
      .setEmoji('🎫'),
    new ButtonBuilder()
      .setCustomId(`close_ticket_${langKey}`)
      .setLabel(t.closeTicket)
      .setStyle(ButtonStyle.Danger)
      .setEmoji('🔒')
  );
}

async function registerCommands() {
  const commands = [
    new SlashCommandBuilder()
      .setName('oferta')
      .setDescription('Wysyła polski panel oferty')
      .setDefaultMemberPermissions(PermissionsBitField.Flags.Administrator),

    new SlashCommandBuilder()
      .setName('offer')
      .setDescription('Sends the English offer panel')
      .setDefaultMemberPermissions(PermissionsBitField.Flags.Administrator),

    new SlashCommandBuilder()
      .setName('panel')
      .setDescription('Wysyła panel wyboru języka / Sends language selection panel')
      .setDefaultMemberPermissions(PermissionsBitField.Flags.Administrator),

    new SlashCommandBuilder()
      .setName('zamknij')
      .setDescription(getLang('pl').cmdClose)
      .setDefaultMemberPermissions(PermissionsBitField.Flags.ManageChannels),

    new SlashCommandBuilder()
      .setName('close')
      .setDescription(getLang('en').cmdClose)
      .setDefaultMemberPermissions(PermissionsBitField.Flags.ManageChannels),
  ].map((cmd) => cmd.toJSON());

  const rest = new REST({ version: '10' }).setToken(config.token);

  await rest.put(
    Routes.applicationGuildCommands(config.clientId, config.guildId),
    { body: commands }
  );

  console.log('Zarejestrowano komendy slash.');
}

async function createTicket(interaction, langKey = config.defaultLanguage) {
  const t = getLang(langKey);
  const guild = interaction.guild;

  const existingChannel = guild.channels.cache.find(
    (channel) =>
      channel.parentId === config.ticketCategoryId &&
      channel.topic === `ticket-owner:${interaction.user.id}`
  );

  if (existingChannel) {
    return interaction.reply({
      content: `${t.ticketAlreadyExists} ${existingChannel}`,
      ephemeral: true,
    });
  }

  const safeName = interaction.user.username
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '-')
    .slice(0, 20);

  const channel = await guild.channels.create({
    name: `ticket-${safeName}`,
    type: ChannelType.GuildText,
    parent: config.ticketCategoryId,
    topic: `ticket-owner:${interaction.user.id}`,
    permissionOverwrites: [
      {
        id: guild.roles.everyone.id,
        deny: [PermissionsBitField.Flags.ViewChannel],
      },
      {
        id: interaction.user.id,
        allow: [
          PermissionsBitField.Flags.ViewChannel,
          PermissionsBitField.Flags.SendMessages,
          PermissionsBitField.Flags.ReadMessageHistory,
        ],
      },
      {
        id: config.supportRoleId,
        allow: [
          PermissionsBitField.Flags.ViewChannel,
          PermissionsBitField.Flags.SendMessages,
          PermissionsBitField.Flags.ReadMessageHistory,
          PermissionsBitField.Flags.ManageChannels,
        ],
      },
    ],
  });

  const infoEmbed = new EmbedBuilder()
    .setColor(0x5865f2)
    .setTitle(`🎫 ${t.newTicket}`)
    .setDescription([
      t.ticketIntro.replace('{user}', `${interaction.user}`),
      '',
      `**${t.sendBestInfo}**`,
      t.spec1,
      t.spec2,
      t.spec3,
      t.spec4,
      t.spec5,
    ].join('\n'));

  const closeRow = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId(`close_ticket_${langKey}`)
      .setLabel(t.closeTicket)
      .setStyle(ButtonStyle.Danger)
      .setEmoji('🔒')
  );

  await channel.send({
    content: `${interaction.user} <@&${config.supportRoleId}>`,
    embeds: [infoEmbed],
    components: [closeRow],
  });

  if (config.ticketLogChannelId) {
    const logChannel = guild.channels.cache.get(config.ticketLogChannelId);
    if (logChannel && logChannel.isTextBased()) {
      await logChannel.send(`📨 Ticket opened by ${interaction.user.tag}: ${channel}`);
    }
  }

  await interaction.reply({
    content: `${t.ticketCreated} ${channel}`,
    ephemeral: true,
  });
}

async function closeTicket(interaction, langKey = config.defaultLanguage) {
  const t = getLang(langKey);
  const channel = interaction.channel;

  if (!channel || channel.type !== ChannelType.GuildText) {
    return interaction.reply({
      content: t.ticketOnlyText,
      ephemeral: true,
    });
  }

  if (!channel.parentId || channel.parentId !== config.ticketCategoryId) {
    return interaction.reply({
      content: t.notTicket,
      ephemeral: true,
    });
  }

  await interaction.reply({ content: t.closingTicket });

  if (config.ticketLogChannelId) {
    const logChannel = interaction.guild.channels.cache.get(config.ticketLogChannelId);
    if (logChannel && logChannel.isTextBased()) {
      await logChannel.send(`🔒 Ticket closed: #${channel.name} by ${interaction.user.tag}`);
    }
  }

  setTimeout(async () => {
    try {
      await channel.delete();
    } catch (error) {
      console.error('Nie udało się usunąć ticketu:', error);
    }
  }, 5000);
}

client.once('ready', async () => {
  console.log(`Bot zalogowany jako ${client.user.tag}`);
  try {
    await registerCommands();
  } catch (error) {
    console.error('Błąd rejestracji komend:', error);
  }
});

client.on('interactionCreate', async (interaction) => {
  try {
    if (interaction.isChatInputCommand()) {
      if (interaction.commandName === 'oferta') {
        await interaction.channel.send({
          embeds: [buildOfferEmbed(interaction.guild, 'pl')],
          components: [buildTicketButtons('pl')],
        });

        return interaction.reply({
          content: getLang('pl').offerSent,
          ephemeral: true,
        });
      }

      if (interaction.commandName === 'offer') {
        await interaction.channel.send({
          embeds: [buildOfferEmbed(interaction.guild, 'en')],
          components: [buildTicketButtons('en')],
        });

        return interaction.reply({
          content: getLang('en').offerSent,
          ephemeral: true,
        });
      }

      if (interaction.commandName === 'panel') {
        await interaction.channel.send({
          content: 'Wybierz język panelu / Choose panel language:',
          components: [buildLanguageButtons()],
        });

        return interaction.reply({
          content: 'Panel wyboru języka został wysłany.',
          ephemeral: true,
        });
      }

      if (interaction.commandName === 'zamknij') {
        return closeTicket(interaction, 'pl');
      }

      if (interaction.commandName === 'close') {
        return closeTicket(interaction, 'en');
      }
    }

    if (interaction.isButton()) {
      if (interaction.customId === 'send_offer_pl') {
        await interaction.channel.send({
          embeds: [buildOfferEmbed(interaction.guild, 'pl')],
          components: [buildTicketButtons('pl')],
        });

        return interaction.reply({
          content: 'Wysłałem polski panel oferty.',
          ephemeral: true,
        });
      }

      if (interaction.customId === 'send_offer_en') {
        await interaction.channel.send({
          embeds: [buildOfferEmbed(interaction.guild, 'en')],
          components: [buildTicketButtons('en')],
        });

        return interaction.reply({
          content: 'I sent the English offer panel.',
          ephemeral: true,
        });
      }

      if (interaction.customId === 'open_ticket_pl') {
        return createTicket(interaction, 'pl');
      }

      if (interaction.customId === 'open_ticket_en') {
        return createTicket(interaction, 'en');
      }

      if (interaction.customId === 'close_ticket_pl') {
        return closeTicket(interaction, 'pl');
      }

      if (interaction.customId === 'close_ticket_en') {
        return closeTicket(interaction, 'en');
      }
    }
  } catch (error) {
    console.error(error);

    const fallback = getLang(config.defaultLanguage).genericError;

    if (interaction.replied || interaction.deferred) {
      await interaction.followUp({
        content: fallback,
        ephemeral: true,
      });
    } else {
      await interaction.reply({
        content: fallback,
        ephemeral: true,
      });
    }
  }
});

client.login(config.token);
