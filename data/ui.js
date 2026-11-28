// Подписи интерфейса: заголовки секций, навигация, кнопки. Факты о себе здесь не хранятся.
export const ui = {
  ru: {
    lang: "ru",
    path: "/",
    sections: {
      about: "Обо мне",
      interests: "Интересы",
      learning: "Чему хочу научиться",
      process: "Как я сделал эту страницу",
      projects: "Проекты",
      skills: "Навыки",
      experience: "Опыт",
      contacts: "Контакты",
    },
    nav: ["about", "projects", "experience", "contacts"],
    statusDone: "готово",
    switchTo: { href: "/en", label: "EN", title: "English version" },
  },
  en: {
    lang: "en",
    path: "/en",
    sections: {
      about: "About",
      interests: "Interests",
      learning: "What I want to learn",
      process: "How I built this page",
      projects: "Projects",
      skills: "Skills",
      experience: "Experience",
      contacts: "Contact",
    },
    nav: ["about", "projects", "experience", "contacts"],
    statusDone: "done",
    switchTo: { href: "/", label: "RU", title: "Русская версия" },
  },
};
