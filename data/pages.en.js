// Английский перевод data/pages.js. Факты те же, структура та же.
// Названия проектов совпадают с data/profile.en.js: по ним карточка на главной находит свою страницу.

export const projectPages = [
  {
    slug: "this-site",
    title: "This page",
    status: "in progress",
    stack: ["Next.js 16", "App Router", "CSS Modules", "Claude Code", "Git", "Vercel"],
    task: "Build a page about myself for an AI developer internship. The job posting's condition: build it with Claude Code or another AI tool.",
    done: [
      "Created the project with create-next-app: JavaScript, App Router, no Tailwind.",
      "Wrote CLAUDE.md with rules for the agent: the stack, the style, a ban on new packages and made-up facts, lint and build before every commit.",
      "Moved all the copy into data/profile.js and the interface labels into a separate file. Components only display the data.",
      "Made a Russian version at / and an English one at /en from the same markup.",
      "Worked in a branch, merging changes into main through pull requests. Deploy on Vercel.",
    ],
    result: "The site works on phones and computers and passes lint and build. The process is described in detail on the “How I built this site” page.",
    learned: [
      "Why JavaScript and not TypeScript: I wanted to understand every line, and I already knew JS.",
      "How routing works in the App Router: folders, route groups, the dynamic [slug].",
      "That an agent needs context: CLAUDE.md, AGENTS.md and a precisely worded task.",
    ],
  },
  {
    slug: "vending-analytics",
    title: "Vending network analytics",
    status: "done",
    stack: ["Python", "pandas", "Matplotlib", "Jupyter"],
    task: "Internship at VBox (Sheksiz Orta LLP), June 8 – July 4, 2026. Analyze the operational data of a vending machine network and calculate metrics for management. The data is a training set prepared by the company.",
    done: [
      "Loaded 11 CSV tables into pandas: machines, offices, products, categories, stock, sales, payments, repairs, employees, restocks.",
      "Checked the types, converted dates to datetime and joined the tables by keys with merge.",
      "Calculated total revenue, revenue for 10 offices and the top 10 products by sales.",
      "Used the repair log to find the machines that break down more often than others and calculated the average repair time.",
      "Compared stock with the minimum threshold and got a list of products that need restocking.",
      "Built charts in Matplotlib and wrote a report.",
    ],
    result: "Internship grade: 99/100.",
    learned: [
      "Before calculating anything, you need to understand how the tables are linked. I started with a diagram of the relationships.",
      "Dates almost always come in as strings: without converting them to datetime you can't calculate repair time.",
      "A lot of what I did in pandas is easier in SQL. That's what I'm brushing up on next.",
    ],
  },
  {
    slug: "retail-dashboard",
    title: "Retail sales dashboard",
    status: "in progress",
    stack: ["Power BI", "DAX", "Power Query"],
    task: "A sales dashboard for a chain of stores: revenue, margin, trends by store and ABC analysis of products. A topic close to home: I've been working in retail for a year and a half.",
    done: [
      "Plan: open data, cleaning in Power Query, a star schema model, 8–10 DAX measures.",
    ],
    result: "The project is in progress. A link and screenshots will appear here when it's ready.",
    learned: [],
  },
];

export const howIBuilt = {
  title: "How I built this site",
  intro: "The job posting asked for a page about yourself built with AI. I decided to also show how exactly I work with an agent: what I hand off, what I check myself and where the agent got things wrong.",
  steps: [
    {
      step: "01",
      title: "Setup",
      text: "Installed Node.js and Git and created the project with create-next-app. The project came with an AGENTS.md file from Next.js itself: version 16 is new, and the agent has to read the docs from node_modules instead of relying on memory. I included this file in my CLAUDE.md.",
    },
    {
      step: "02",
      title: "Rules for the agent",
      text: "In CLAUDE.md I described the stack, the style and the limits: no new npm packages without my approval, no made-up facts, lint and build before every commit, small commits with clear prefixes.",
    },
    {
      step: "03",
      title: "Copy separate from code",
      text: "All the copy lives in data/profile.js. The agent builds the components, but I control the content. That makes it easier to check there's nothing untrue on the site.",
    },
    {
      step: "04",
      title: "The first version failed",
      text: "The first version worked but was dry and boring: identical blocks and resume-style copy. I rewrote the copy as a story about myself, gave the agent references, and the page was rebuilt in a different style. The terminal became the main character.",
    },
    {
      step: "05",
      title: "Where the agent got it wrong",
      text: "Twice I found an old version of profile.js in the project instead of the new one. Now I write “re-read the file from disk” right in the task and check the diff before committing.",
    },
    {
      step: "06",
      title: "Checks",
      text: "npm run lint and npm run build before committing, a check at 360px wide, animations turn off with prefers-reduced-motion.",
    },
    {
      step: "07",
      title: "Git and deploy",
      text: "I work in branches and merge changes into main through a pull request with review. Vercel publishes the site by itself after every push to main.",
    },
  ],
  lessons: [
    "AI makes the first version fast, but it's the person who sets the task and checks the result who makes it good.",
    "An agent needs context: project rules, documentation and precise wording.",
    "Reading the diff before committing is a must, even if I didn't write the code.",
  ],
};
