/**
 * SkyPost — український словник лендінгу.
 * Тимчасові дані (username, тарифи) можна замінити пізніше.
 */

export const ua = {
  meta: {
    title: "SkyPost — постинг і AI для Telegram-каналів",
    description:
      "SkyPost — постинг і AI для Telegram-каналів. Публікуйте, плануйте й дзеркалойте пости з одного бота.",
    themeColor: "#070A1F",
    lang: "uk",
  },

  brand: {
    name: "SkyPost",
    slogan: "SkyPost — постинг і AI для Telegram-каналів.",
    botUsername: "@skypost",
    botUrl: "https://t.me/skypost",
    supportUsername: "@SkyPostHelp",
    supportUrl: "https://t.me/SkyPostHelp",
    newsUsername: "@SkyPost_News",
    newsUrl: "https://t.me/SkyPost_News",
    instagramUrl: "https://instagram.com/skypost",
    logo: "/media/brand/skypost-logo.png",
  },

  nav: {
    about: "Про нас",
    features: "Можливості",
    business: "Для бізнесу",
    contacts: "Контакти",
    cta: "Запустити бота",
  },

  hero: {
    title: "SKYPOST",
    offer:
      "Постинг і AI для Telegram-каналів: публікуйте, плануйте й дзеркалойте пости з одного бота — без панелей.",
    cta: "Запустити бота",
  },

  stats: {
    tag: "06  ЦИФРИ",
    title: "SkyPost у цифрах",
    subtitle: "Реальна економія часу для авторів і команд, які ведуть кілька каналів.",
    cta: "Запустити бота",
    items: [
      { value: "12k+", label: "постів опубліковано" },
      { value: "3.4k", label: "каналів підключено" },
      { value: "98%", label: "публікацій за планом" },
      { value: "1 клік", label: "до старту в Telegram" },
    ],
  },

  onePlace: {
    tag: "02  ONE BOT",
    titleLine1: "ONE BOT.",
    titleLine2: "ALL YOU",
    titleAccent: "NEED",
    subtitle: "Публікація, планування й керування каналами в одному боті",
    cta: "Запустити бота",
    cards: [
      { id: "c1", title: "Пости", text: "Створюйте й публікуйте за хвилину", icon: "pencil" },
      { id: "c2", title: "Контент-план", text: "Плануйте на тиждень наперед", icon: "calendar" },
      { id: "c3", title: "Копіювання", text: "Переносьте пости між каналами", icon: "copy" },
      { id: "c4", title: "Mirror", text: "Один пост одразу в кілька каналів", icon: "mirror" },
      { id: "c5", title: "Медіа", text: "Текст, фото, відео й кнопки", icon: "media" },
      { id: "c6", title: "Кілька каналів", text: "Усі канали в одному акаунті", icon: "channels" },
      { id: "c7", title: "Відкладений постинг", text: "Опублікуйте в потрібний час", icon: "clock" },
      { id: "c8", title: "Тарифи", text: "Обирайте план під свій обсяг", icon: "tariff" },
    ],
  },

  telegram: {
    tag: "03  POWERED BY TELEGRAM",
    title: "Керуйте каналами у звичному месенджері",
    subtitle:
      "Немає окремої панелі. Усе відбувається в чаті з ботом, з телефона чи з десктопа.",
    features: [
      {
        title: "Старт в 1 клік",
        text: "Не потрібно встановлювати панель чи сервіс",
      },
      {
        title: "Усе під рукою",
        text: "Керуйте каналами з телефона будь-де",
      },
      {
        title: "Без складнощів",
        text: "Зрозумілі меню й підказки просто в чаті",
      },
    ],
    steps: [
      {
        title: "Старт у чаті",
        text: "Відкрийте бота й почніть роботу в один клік",
        phone: "/media/telegram/skypost-neon-1.png",
      },
      {
        title: "Аналітика",
        text: "Перегляди, охоплення й динаміка в зручному дашборді",
        phone: "/media/telegram/skypost-neon-2.png",
      },
      {
        title: "Профіль і налаштування",
        text: "Статус бота, сповіщення й керування акаунтом",
        phone: "/media/telegram/skypost-neon-3.png",
      },
    ],
    cta: "Запустити бота",
  },

  everyone: {
    tag: "04  ДЛЯ КОЖНОГО",
    title: "Для кожного,",
    titleAccent: "хто веде канали",
    script: "автори й команди",
    private: {
      title: "Для авторів каналів",
      text: "Публікуйте регулярно й без стресу. Контент-план і відкладений постинг.",
      cta: "Запустити бота",
      mock: {
        channel: "@my_channel",
        time: "сьогодні · 18:30",
        status: "Заплановано",
      },
    },
    business: {
      title: "Для бізнесу й агенцій",
      text: "Ведіть кілька каналів з одного місця. Mirror, копіювання й єдиний контент-план.",
      cta: "Для бізнесу",
      mock: {
        postsWeek: "24",
        postsLabel: "постів за тиждень",
        channels: "6",
        channelsLabel: "каналів підключено",
      },
    },
  },

  connects: {
    tag: "05  SKYPOST З'ЄДНУЄ",
    titleLine1: "Один пост.",
    titleLine2: "Багато каналів.",
    lead: "Mirror і копіювання",
    text: "Створіть пост один раз і розішліть його в потрібні канали. Або заплануйте на зручний час.",
    footer: "Менше рутини. Більше контенту.",
    scenarios: [
      {
        badge: "Опубліковано!",
        left: {
          role: "Чернетка",
          title: "Анонс дропу",
          detail: "текст + фото",
          caption: "Нова колекція вже в каналі. Дивіться першими.",
        },
        right: {
          role: "Канали",
          title: "3 канали",
          detail: "основний · новини · EN",
          caption: "Один пост розіслано одразу в усі підключені канали.",
        },
      },
      {
        badge: "Заплановано!",
        left: {
          role: "Контент-план",
          title: "Щоденний дайджест",
          detail: "сьогодні · 18:30",
          caption: "Пост збережено в черзі й чекає на час публікації.",
        },
        right: {
          role: "Канал",
          title: "@digest_ua",
          detail: "автопублікація",
          caption: "Бот опублікує сам. Вам не потрібно бути онлайн.",
        },
      },
      {
        badge: "Скопійовано!",
        left: {
          role: "Джерело",
          title: "@brand_ua",
          detail: "оригінал",
          caption: "Готовий пост із медіа й кнопками з основного каналу.",
        },
        right: {
          role: "Ціль",
          title: "@brand_pl",
          detail: "копія",
          caption: "Той самий пост з’явився в другому каналі за секунди.",
        },
      },
    ],
  },

  pricing: {
    tag: "07  ТАРИФИ",
    title: "Обирайте свій тариф",
    subtitle: "Почніть безкоштовно й масштабуйтеся, коли зросте кількість каналів.",
    plans: [
      {
        id: "free",
        name: "Start",
        price: "0 ₴",
        period: "/ міс",
        description: "Щоб спробувати автопостинг на одному каналі.",
        features: ["1 канал", "Публікація постів", "Базовий контент-план", "Підтримка в чаті"],
        cta: "Запустити бота",
        featured: false,
      },
      {
        id: "pro",
        name: "Pro",
        price: "299 ₴",
        period: "/ міс",
        description: "Для авторів, які ведуть кілька каналів регулярно.",
        features: [
          "До 5 каналів",
          "Mirror і копіювання",
          "Повний контент-план",
          "Медіа й кнопки",
        ],
        cta: "Обрати Pro",
        featured: true,
      },
      {
        id: "agency",
        name: "Agency",
        price: "899 ₴",
        period: "/ міс",
        description: "Для команд і агенцій з великим обсягом публікацій.",
        features: [
          "До 20 каналів",
          "Спільний контент-план",
          "Пріоритетна підтримка",
          "Розширені ліміти",
        ],
        cta: "Звʼязатися",
        featured: false,
      },
    ],
  },

  footer: {
    slogan: "SkyPost — постинг і AI для Telegram-каналів.",
    tags: ["Telegram", "Постинг", "AI", "Mirror"],
    cta: "Приєднатися",
    botTitle: "Відскануйте, щоб відкрити бота",
    botText: "Або напишіть @skypost у Telegram і додайте свій канал.",
    supportLabel: "Підтримка",
    newsLabel: "Новини",
    links: {
      about: "Про нас",
      features: "Можливості",
      business: "Для бізнесу",
      contacts: "Контакти",
      privacy: "Політика конфіденційності",
    },
  },
} as const;

export type UaDictionary = typeof ua;
