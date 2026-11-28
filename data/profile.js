export const profile = {
  name: "Алмат Кобейбек",
  role: "Стажёр AI-разработчик",
  tagline:
    "Студент 3 курса Big Data Analysis в Astana IT University. Анализирую данные на Python, а веб-приложения учусь собирать вместе с AI-инструментами.",
  location: "Астана",

  about: {
    study:
      "Astana IT University, Big Data Analysis, 2024–2027. Сильнее всего мне даются курсы по данным и ML: Information Retrieval and Data Mining, Deep Learning, Introduction to Bioinformatics.",
    interests: [
      "Вайбкодинг: собирать идею в работающую страницу за вечер",
      "Музыка: инди-рок, пост-панк, шугейз, поп-панк, хип-хоп",
      "Психология и юмор",
      "Игры",
    ],
    learning: [
      "Next.js и деплой на Vercel",
      "Командный Git: ветки, pull request, code review",
      "Работа с Claude Code в живом продукте",
      "Интеграции: Firebase, Stripe",
    ],
  },

  skills: [
    { group: "Языки", items: ["Python", "SQL", "JavaScript", "HTML", "CSS"] },
    { group: "Данные", items: ["pandas", "Matplotlib", "scikit-learn", "Power BI", "PostgreSQL"] },
    { group: "Инструменты", items: ["Git", "GitHub", "Next.js", "Vercel", "Claude Code", "Jupyter"] },
  ],

  projects: [
    {
      title: "Этот сайт",
      status: "готово",
      description:
        "Страница на Next.js (App Router), сделанная с Claude Code. Работа через ветку и pull request, деплой на Vercel.",
      stack: ["Next.js", "CSS Modules", "Vercel", "Claude Code"],
      link: "TODO: ссылка на репозиторий",
    },
    {
      title: "Аналитика вендинговой сети",
      status: "готово",
      description:
        "Практика в VBox: объединил 11 связанных CSV-таблиц, посчитал выручку по офисам, топ товаров, среднее время ремонта автоматов и товары ниже минимального остатка.",
      stack: ["Python", "pandas", "Matplotlib", "Jupyter"],
      link: null,
    },
    {
      title: "Дашборд продаж ритейла",
      status: "в работе",
      description: "Power BI: звёздная схема, DAX-меры, ABC-анализ товаров.",
      stack: ["Power BI", "DAX", "Power Query"],
      link: null,
    },
  ],

  experience: [
    {
      place: "VBox (ТОО «Sheksiz Orta»)",
      role: "Стажёр-аналитик данных",
      period: "июнь – июль 2026",
    },
    {
      place: "H&M",
      role: "Продавец-кассир",
      period: "июнь 2025 – сейчас",
    },
  ],

  contacts: {
    email: "kobeibekalmat@gmail.com",
    telegram: "https://t.me/lokerbek",
    github: "https://github.com/lokerbek",
  },
};
