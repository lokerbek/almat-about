// Английский перевод data/profile.js. Факты те же, структура та же.
export const profile = {
  name: "Almat Kobeibek",
  handle: "@lokerbek",
  status: "Looking for an internship · Astana / remote",
  role: "Aspiring AI developer with a background in data analytics",

  hero: {
    hello: "Hi, I'm Almat.",
    lead: "I study Big Data Analysis, work at H&M and experiment with AI development. I love it when an idea turns into a working product in one evening. This page is one of them.",
    terminal: [
      "> claude",
      "> read CLAUDE.md and build a page about me",
      "✓ 6 sections, deployed to Vercel",
    ],
  },

  stats: [
    { value: "11", label: "tables joined in pandas during my internship at VBox" },
    { value: "99/100", label: "grade for that internship" },
    { value: "6", label: "new hires I trained at H&M" },
    { value: "1", label: "evening it took to build the first version of this page" },
  ],

  about: {
    story: [
      "I'm a third-year Big Data Analysis student at Astana IT University. First year was hard, but then I got into data and ML: 99 in Data Mining, 93 in Deep Learning, 95 in Bioinformatics.",
      "This summer I did an internship at VBox: in pandas I joined 11 tables about sales, vending machines and repairs, and put together a KPI report. I got 99/100.",
      "I've been working at H&M for a year and a half. It's a very social job: I learned to talk calmly with all kinds of people and to explain to new hires how things work. It helps me understand what people actually need.",
      "Lately I'm hooked on AI development. Getting ready-made code from Claude isn't enough for me: I want to understand how it works and be able to check the result. That's why I'm looking for an internship with a real product, code review and people more experienced than me.",
    ],
    interests: [
      { title: "AI development", text: "My main source of inspiration. Build it with Claude Code, show it, rebuild it." },
      { title: "Data", text: "I love it when a table with thousands of rows turns into one clear conclusion." },
      { title: "Hardware and tech", text: "I follow smartphones and PC hardware. Right now I'm figuring out the Neo4j graph database for a university project." },
      { title: "Music", text: "Russian indie rock, post-punk, shoegaze, pop-punk, rap rock, hip-hop, neo-psychedelia. I like comparing how an artist's sound changes from album to album." },
      { title: "Internet culture", text: "Memes, TikTok and weird videos where you have to dig up the reference. I'm curious why one thing takes off and another doesn't." },
      { title: "Co-op games", text: "I play with friends and notice why some game mechanics hook you and others don't." },
      { title: "Psychology", text: "I'm curious why people do what they do. It comes in handy when you build a product for them." },
      { title: "Experimental cooking", text: "I cook with whatever is at home and experiment with sauces. Prototyping of a kind, too." },
    ],
    learning: [
      "Ship my first feature to production and see how people use it",
      "Read other people's code, find bugs and fix them",
      "Go through a real code review and learn to work with feedback",
      "Understand React and Next.js instead of just relying on AI",
      "Learn Firebase, Stripe and Trigger.dev on real tasks",
      "Give tasks to AI agents and check what they did",
    ],
  },

  process: [
    { step: "01", text: "Wrote the rules for the AI in CLAUDE.md: the stack, the style and a ban on making up facts about me." },
    { step: "02", text: "Moved all the copy into one file, data/profile.js. I control the content, not the model." },
    { step: "03", text: "The first version came out dry and boring. I rewrote the copy, collected references and rebuilt the design." },
    { step: "04", text: "I work in a separate branch and merge changes into main through a pull request." },
    { step: "05", text: "Deployed on Vercel: every push to main updates the site by itself." },
  ],

  projects: [
    {
      title: "This page",
      status: "in progress",
      description: "Next.js 16 (App Router), built in Claude Code. Branch, pull request, deploy to Vercel. How exactly I did it is described above.",
      stack: ["Next.js", "Claude Code", "Vercel", "Git"],
      link: "https://github.com/lokerbek/almat-about",
    },
    {
      title: "Vending network analytics",
      status: "done",
      description: "Internship at VBox, on a training dataset from the company. Joined 11 tables: machines, offices, sales, repairs, stock. Calculated revenue by office, found the machines that break down most often and the products that need restocking.",
      stack: ["Python", "pandas", "Matplotlib", "Jupyter"],
      link: null,
    },
    {
      title: "Retail sales dashboard",
      status: "in progress",
      description: "Power BI: star schema, DAX measures, ABC analysis of products. A topic close to home: I've been seeing retail from the inside for a year and a half.",
      stack: ["Power BI", "DAX", "Power Query"],
      link: null,
    },
  ],

  skills: [
    { group: "I write in", items: ["Python", "SQL", "JavaScript", "HTML/CSS"] },
    { group: "I work with data", items: ["pandas", "Matplotlib", "scikit-learn", "Power BI", "PostgreSQL"] },
    { group: "Tools", items: ["Claude Code", "Git", "GitHub", "Next.js", "Vercel", "Jupyter"] },
  ],

  experience: [
    {
      place: "VBox (Sheksiz Orta LLP)",
      role: "Data Analyst Intern",
      period: "June – July 2026",
      note: "University internship: Python and pandas, 11 tables, a KPI report. Grade: 99/100.",
    },
    {
      place: "H&M",
      role: "Sales Associate & Cashier",
      period: "June 2025 – present",
      note: "Checkout, receiving stock, reporting. Trained 6 new employees.",
    },
  ],

  contacts: {
    cta: "Got a task or a question? Message me on Telegram, I reply fast.",
    email: "kobeibekalmat@gmail.com",
    telegram: "https://t.me/lokerbek",
    github: "https://github.com/lokerbek",
  },
};
