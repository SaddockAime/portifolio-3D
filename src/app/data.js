/*
Websites:

- https://github.com/pmndrs/gltfjsx (GLTF JSX for 3D Models)
- https://lucide.dev/icons/ (Lucide Icons)
- https://github.com/anuraghazra/github-readme-stats (Github Readme Stats)
- https://skillicons.dev (Skill Icons to show skills)
- https://github-readme-streak-stats.herokuapp.com (Github Readme Streak Stats)

:root {
  --background: 27 27 27;
  --foreground: 225 225 225;
  --muted: 115 115 115;
  --accent: 254 254 91; #FEFE5B
}

*/

export const projectsData = [
  {
    id: 1,
    name: "Andasy | Cloud Platform (PaaS)",
    description: "Andasy is a Platform-as-a-Service that builds, deploys and runs apps for developers. A developer installs a command-line tool, runs two commands, and the app goes live. It runs any app that works in Docker, including Go, Node.js, Python, Java and PHP.",
    demoLink: "https://andasy.io/",
  },
  {
    id: 2,
    name: "CEJP Rwanda",
    description: "The website for the Episcopal Commission for Justice and Peace of Rwanda.",
    demoLink: "https://cejprwanda.org/",
  },
  {
    id: 3,
    name: "UZABULK | Wholesale B2B Marketplace",
    description: "A wholesale marketplace where buyers source products from trusted suppliers.",
    demoLink: "https://uzabulk.com/",
  },
  {
    id: 4,
    name: "Uza Mobility | Electric Vehicle Marketplace",
    description: "An electric vehicle marketplace and mobility platform for Rwanda.",
    demoLink: "https://uzamobility.com/",
  },
  {
    id: 5,
    name: "SIGNIS World Congress Kigali 2026 | Event Website",
    description: "The official website and registration portal for the first SIGNIS World Congress held in Africa.",
    demoLink: "https://signiscongresskigali2026.rw/",
  },
  {
    id: 6,
    name: "Hope To Hope Website",
    description: "Travel and Tour Website",
    demoLink: "https://hopetohopeglobalsolutions.com/",
  },
  {
    id: 7,
    name: "E-commerce Website",
    description: "Buy and Sell Products",
    demoLink: "https://e-commerce-ninjas.netlify.app/",
  },
  {
    id: 8,
    name: "Education Website",
    description: "Pulse is a platform designed to handle ratings for the companies in the Ed-tech industries with the its first paying customer being Andela.",
    demoLink: "https://atlp-devpulse-fn.vercel.app/",
  },
];

export const BtnList = [
  { label: "Home", link: "/", icon: "home", newTab: false },
  { label: "About", link: "/about", icon: "about", newTab: false },
  { label: "Projects", link: "/projects", icon: "projects", newTab: false },
  { label: "Blogs", link: "/blogs", icon: "blogs", newTab: false },
  { label: "Contact", link: "/contact", icon: "contact", newTab: false },
  {
    label: "Github",
    link: "https://github.com/SaddockAime",
    icon: "github",
    newTab: true,
  },
  {
    label: "LinkedIn",
    link: "https://www.linkedin.com/in/saddock-kabandana-89b914237/",
    icon: "linkedin",
    newTab: true,
  },
  {
    label: "X",
    link: "https://twitter.com/SaddockAime",
    icon: "twitter",
    newTab: true,
  },
  {
    label: "Resume",
    link: "https://docs.google.com/document/d/1dZPdHn9J7bgdQrlIkEkq3J_FHNSATn_8mqJOLBzNAXw/edit?usp=sharing",
    icon: "resume",
    newTab: true,
  },
];

export const blogsData = [
  {
    id: "docker-nodejs-guide",
    title: "Docker for Node.js: How I Containerize My Apps",
    description: "A practical guide to putting a Node.js app inside Docker. No theory, just the steps I use on real projects.",
    date: "2024-12-20",
    image: "https://images.unsplash.com/photo-1605745341112-85968b19335b?w=800&h=500&fit=crop&crop=center",
    category: "DevOps",
    readTime: "9 min read",
    content: {
      intro: "When I first heard about Docker, it sounded complicated. Containers, images, volumes  it felt like a lot. But after using it on a few projects, I can say it is simpler than it looks, and it saves real time. This post shows how I containerize a Node.js app, step by step.",
      sections: [
        {
          title: "Why Bother with Docker?",
          content: "Without Docker, I always had the same problem. The app works on my laptop, then breaks on the server. Different Node version, different OS, missing dependency. Docker fixes this by packaging the app with everything it needs. If it runs on my machine inside Docker, it runs anywhere.",
          image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop&crop=center"
        },
        {
          title: "The Dockerfile I Actually Use",
          content: "I keep my Dockerfile small. I use a node image, copy package.json first, run npm install, then copy the rest of the code. Installing dependencies before copying the code is a small trick that makes builds faster, because Docker caches each step. I also use a .dockerignore file so node_modules and logs do not get copied into the image.",
          image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop&crop=center"
        },
        {
          title: "Common Mistakes I Made",
          content: "I ran the container as root at first  bad idea. I forgot to set the NODE_ENV variable. I also tried to put the database in the same container as the app, which made everything harder to manage. The lesson: one container does one job. The app goes in one, the database in another, and docker-compose connects them."
        }
      ],
      conclusion: "You do not need to master Docker to benefit from it. Start with one app, write a small Dockerfile, and build from there. After a week of using it, going back to manual deployment feels painful."
    },
    images: [
      "https://images.unsplash.com/photo-1605745341112-85968b19335b?w=800&h=500&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop&crop=center"
    ]
  },
  {
    id: "postgres-vs-mongodb",
    title: "PostgreSQL or MongoDB? How I Choose for My Projects",
    description: "Both are great databases, but they solve different problems. Here is how I decide which one to use.",
    date: "2024-12-12",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=500&fit=crop&crop=center",
    category: "Backend",
    readTime: "7 min read",
    content: {
      intro: "I have used both PostgreSQL and MongoDB on real projects, and I have made the wrong choice before. Picking a database is not about which one is better in general. It is about which one fits your data. Here is how I think about it now.",
      sections: [
        {
          title: "When I Pick PostgreSQL",
          content: "Most of the time, I reach for PostgreSQL. If my data has clear relationships  users, orders, payments, things that connect to each other  SQL just fits. PostgreSQL also handles complex queries well, and the data stays consistent even when many people use the app at the same time. For anything involving money or records that must never be wrong, it is my default choice.",
          image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&h=400&fit=crop&crop=center"
        },
        {
          title: "When MongoDB Makes Sense",
          content: "MongoDB shines when the data looks like a document. A blog post with comments, a product with random attributes, a user profile that changes shape over time  this kind of data does not fit neatly into tables. With MongoDB I can store it as it is, without forcing a structure. It is also nice for fast prototyping because I can change the shape of my data without writing migrations.",
          image: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=800&h=400&fit=crop&crop=center"
        },
        {
          title: "My Honest Rule",
          content: "If I am not sure, I use PostgreSQL. It is flexible enough for most cases, and it forces me to think about my data structure early, which saves me from headaches later. I only pick MongoDB when I know the data is document-shaped and will stay that way."
        }
      ],
      conclusion: "There is no war between SQL and NoSQL. They are tools. Learn both well enough to use them, then pick the one that matches your data instead of following trends."
    },
    images: [
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=500&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&h=400&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=800&h=400&fit=crop&crop=center"
    ]
  },
  {
    id: "nextjs-typescript-fullstack",
    title: "Building a Full-Stack App with Next.js and TypeScript",
    description: "How I structure a Next.js project with TypeScript so it stays clean as it grows.",
    date: "2024-12-05",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=500&fit=crop&crop=center",
    category: "Next.js",
    readTime: "10 min read",
    content: {
      intro: "Next.js with TypeScript is my favorite stack for building full-stack apps. One framework handles the frontend, the API routes, and even server-side rendering. But the freedom Next.js gives you can turn into a mess if you do not structure your project well. This is the structure that works for me.",
      sections: [
        {
          title: "How I Organize the Folders",
          content: "I split my code into clear folders: components for reusable UI pieces, pages for routes, lib for helpers, and a separate folder for API logic. I never put database queries inside components. Components call functions, and those functions talk to the database. This way, if I change the database later, I only touch one folder.",
          image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800&h=400&fit=crop&crop=center"
        },
        {
          title: "Type Safety Across the Stack",
          content: "The best part of using TypeScript with Next.js is sharing types between the frontend and the API. I define my types in one place and import them on both sides. If I rename a field on the server, TypeScript immediately shows me every component that breaks. This has caught more bugs for me than any test I have written.",
          image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=400&fit=crop&crop=center"
        },
        {
          title: "Fetching Data the Right Way",
          content: "Next.js gives you many ways to fetch data: getServerSideProps, getStaticProps, and the newer App Router with server components. I keep it simple. Static pages for content that rarely changes, server-side rendering for anything personalized, and client-side fetching only for interactive parts like search."
        }
      ],
      conclusion: "Next.js and TypeScript are a strong pair, but only if you keep discipline in your folder structure and types. Set rules for yourself on day one, and the project will still make sense six months later."
    },
    images: [
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=500&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800&h=400&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=400&fit=crop&crop=center"
    ]
  },
  {
    id: "github-actions-ci-cd",
    title: "Setting Up CI/CD with GitHub Actions for My Node.js Apps",
    description: "How I automated testing and deployment with GitHub Actions. Step by step, with the exact workflow file I use.",
    date: "2024-11-27",
    image: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=800&h=500&fit=crop&crop=center",
    category: "DevOps",
    readTime: "9 min read",
    content: {
      intro: "For a long time, I deployed my apps by hand. Run the tests, build the project, upload the files, restart the server. It worked, but it was slow and I kept making small mistakes. Then I set up CI/CD with GitHub Actions, and now pushing code to GitHub does all of that for me. This is how I set it up.",
      sections: [
        {
          title: "What CI/CD Actually Does",
          content: "CI means Continuous Integration. Every time I push code, GitHub Actions runs my tests and checks that nothing broke. CD means Continuous Delivery  if the tests pass, the app deploys automatically. The point is simple: boring, repeated tasks should be done by machines, not by me at 11pm.",
          image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=400&fit=crop&crop=center"
        },
        {
          title: "The Workflow File I Use",
          content: "My workflow file has three jobs. First, it installs the dependencies and runs the tests. Second, it builds the app to make sure there are no build errors. Third, if both pass and the push was to the main branch, it deploys. Each job runs in a fresh virtual machine, so the result does not depend on my laptop setup. The whole file is about 40 lines, and GitHub has templates that get you started in minutes.",
          image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800&h=400&fit=crop&crop=center"
        },
        {
          title: "Environment Variables and Secrets",
          content: "The part that confused me at first was secrets. My app needs database passwords and API keys, and I could not put those in the workflow file because the repo is public. The fix is GitHub Secrets  you store sensitive values in the repository settings, and the workflow reads them without ever showing them in logs."
        }
      ],
      conclusion: "Setting up CI/CD felt like a big task before I did it. In reality, it took one afternoon, and it paid for itself within a week. Start small: just run your tests on every push. Add deployment later. You will never want to go back to manual deploys."
    },
    images: [
      "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=800&h=500&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=400&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800&h=400&fit=crop&crop=center"
    ]
  },
  {
    id: "ci-cd-lessons-learned",
    title: "5 CI/CD Mistakes I Made So You Don't Have To",
    description: "Real mistakes from real projects  broken pipelines, failed deploys, and what I changed to fix them.",
    date: "2024-11-18",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop&crop=center",
    category: "DevOps",
    readTime: "7 min read",
    content: {
      intro: "My first CI/CD pipelines were not pretty. I broke the main branch twice, deployed a broken build to production once, and spent hours debugging a pipeline that worked fine on my machine. Each mistake taught me something. Here are the five biggest ones, and how I avoid them now.",
      sections: [
        {
          title: "Mistake 1: No Tests in the Pipeline",
          content: "My first workflow only built the app and deployed it. Fast? Yes. Safe? No. One day a broken commit went straight to production. Now the rule is simple: no green tests, no deploy. The pipeline exists to stop me from being careless, not just to move code around.",
          image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop&crop=center"
        },
        {
          title: "Mistake 2: Building in the Same Step as Deploying",
          content: "I used to build and deploy in one long script. When it failed halfway, I had a mess  half old version, half new. I learned to separate the steps: build first, save the result as an artifact, then deploy that exact artifact. If anything fails, the live version stays untouched.",
          image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop&crop=center"
        },
        {
          title: "Mistakes 3 to 5: The Quick List",
          content: "Third, I forgot to pin my dependency versions, so the pipeline installed a new package version that broke everything. Lock files fixed that. Fourth, my pipeline took 20 minutes because I never cached the dependencies  caching cut it to 5. Fifth, I gave the workflow too many permissions. It only needs access to what it actually uses, nothing more."
        }
      ],
      conclusion: "CI/CD is not about having a fancy setup. It is about making failures cheap and catching them early. Every mistake above came from skipping a small step that felt unnecessary at the time. Do the boring things right, and the pipeline will save you on a bad day."
    },
    images: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop&crop=center"
    ]
  },
  {
    id: "git-lessons-learned",
    title: "Git Commands That Saved My Projects More Than Once",
    description: "You do not need to know every Git command. These are the ones I actually use when things go wrong.",
    date: "2024-11-18",
    image: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=800&h=500&fit=crop&crop=center",
    category: "Tools",
    readTime: "6 min read",
    content: {
      intro: "Git used to scare me. I would avoid certain commands because I was afraid of breaking something. Over time, I learned that a few commands handle almost every problem. This post is not a full Git tutorial  it is the short list I wish I had when I started.",
      sections: [
        {
          title: "Undoing Mistakes Safely",
          content: "git reflog is my safety net. When I mess up a rebase or delete a branch by accident, reflog shows me every move I made, and I can go back to any point. git stash is another lifesaver  it puts my unfinished changes aside so I can quickly switch branches when something urgent comes up.",
          image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=400&fit=crop&crop=center"
        },
        {
          title: "Working with Others Without Pain",
          content: "On team projects, I pull with rebase instead of merge to keep history clean. Before pushing, I run git log to read my commits  if the messages are vague, I fix them with an interactive rebase. Small habits like this make pull requests much easier for teammates to review.",
          image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=400&fit=crop&crop=center"
        },
        {
          title: "Writing Commits People Actually Read",
          content: "I follow one rule: the commit message explains why, not what. Nobody needs to read 'fixed bug' in a message  the code shows what changed. But 'fixed login redirect after password reset' tells the story. Good messages make git blame and git log useful instead of confusing."
        }
      ],
      conclusion: "You do not need to master all of Git. Learn the commands that undo mistakes, learn to read your history, and write clear commit messages. That small set will carry you through almost any situation."
    },
    images: [
      "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=800&h=500&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=400&fit=crop&crop=center",
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=400&fit=crop&crop=center"
    ]
  }
];

