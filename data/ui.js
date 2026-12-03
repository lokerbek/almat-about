// Подписи интерфейса: заголовки секций, навигация, кнопки. Факты о себе здесь не хранятся.
export const ui = {
  ru: {
    lang: "ru",
    path: "/",
    prefix: "",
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
    navHowIBuilt: "Как я сделал",
    howIBuiltMore: "Подробнее, как я делал →",
    statusDone: "готово",
    project: {
      back: "← Все проекты",
      stack: "Стек",
      task: "Задача",
      done: "Что сделал",
      result: "Результат",
      learned: "Чему научился",
      open: "Подробнее",
    },
    lessons: "Что я понял",
    switchTo: { lang: "en", label: "EN", title: "English version" },
  },
  en: {
    lang: "en",
    path: "/en",
    prefix: "/en",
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
    navHowIBuilt: "How I built it",
    howIBuiltMore: "More on how I built it →",
    statusDone: "done",
    project: {
      back: "← All projects",
      stack: "Stack",
      task: "Task",
      done: "What I did",
      result: "Result",
      learned: "What I learned",
      open: "Read more",
    },
    lessons: "What I realized",
    switchTo: { lang: "ru", label: "RU", title: "Русская версия" },
  },
};

// Адрес той же страницы на другом языке: /how-i-built ↔ /en/how-i-built.
export function altHref(t, subpath = "") {
  const other = ui[t.switchTo.lang];
  return `${other.prefix}${subpath}` || "/";
}
