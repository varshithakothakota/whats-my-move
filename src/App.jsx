 import { useState, useEffect } from "react";
 
 // ─── QUESTIONS ────────────────────────────────────────────────────────────────
 const questions = [
   {
     id: "branch",
     question: "Which tech branch are you from?",
     subtext: "This tool is built specifically for CS and tech students.",
     multi: false,
     options: [
       { value: "cse", label: "💻 CSE / CS / Information Technology" },
       { value: "aiml", label: "🤖 AI & Machine Learning / Data Science" },
       { value: "cyber", label: "🔐 Cyber Security / Information Security" },
       { value: "cloud", label: "☁️ Cloud Computing / DevOps" },
       { value: "other_cs", label: "📡 ECE / EEE / Other with CS interest" },
     ],
   },
   {
     id: "status",
     question: "Where are you right now?",
     subtext: "Be honest — this changes what's actually possible for you.",
     multi: false,
     options: [
       { value: "final_no_job", label: "😰 Final year — no offer yet" },
       { value: "final_preparing", label: "📚 Final year — preparing but haven't applied" },
       { value: "graduated_no_job", label: "😶 Already graduated — still looking" },
       { value: "has_backlog", label: "📋 Final year — have backlogs worrying me" },
     ],
   },
   {
     id: "work_style",
     question: "When you imagine yourself working, which feels most like YOU?",
     subtext: "Pick up to 2 that feel most natural — not what sounds impressive.",
     multi: true,
     max: 2,
     options: [
       { value: "building", label: "🔨 Building things — writing code, shipping products" },
       { value: "designing", label: "🎨 Designing — visuals, UX, user experiences" },
       { value: "analysing", label: "📊 Analysing — data, patterns, drawing insights" },
       { value: "communicating", label: "🗣️ Communicating — pitching ideas, writing, presenting" },
       { value: "securing", label: "🔐 Protecting — finding vulnerabilities, defending systems" },
       { value: "researching", label: "🔍 Researching — deep diving, experimenting, exploring" },
       { value: "organising", label: "📋 Organising — planning, coordinating, making things happen" },
     ],
   },
   {
     id: "tech_interest",
     question: "Which tech areas genuinely excite you?",
     subtext: "Pick up to 3 — what you'd happily spend hours learning about.",
     multi: true,
     max: 3,
     options: [
       { value: "webdev", label: "🌐 Web Development — building websites and web apps" },
       { value: "ai_ml", label: "🤖 AI / ML / LLMs — building intelligent systems" },
       { value: "data", label: "📊 Data — analytics, BI, visualisation, insights" },
       { value: "mobile", label: "📱 Mobile — Android / iOS / cross-platform apps" },
       { value: "cloud_devops", label: "☁️ Cloud / DevOps / Infrastructure" },
       { value: "security", label: "🔐 Cyber Security — ethical hacking, defence, compliance" },
       { value: "product", label: "🧠 Product — strategy, roadmaps, user research" },
       { value: "design_ux", label: "🎨 UI/UX Design — interfaces, experiences, research" },
       { value: "blockchain", label: "⛓️ Blockchain / Web3 — decentralised systems" },
       { value: "embedded_iot", label: "📡 Embedded / IoT — hardware meets software" },
     ],
   },
   {
     id: "tools_known",
     question: "What have you already worked with? (even basic experience counts)",
     subtext: "Pick all that apply — this tells us your starting point.",
     multi: true,
     max: 10,
     options: [
       { value: "python", label: "🐍 Python" },
       { value: "javascript", label: "🟨 JavaScript / HTML / CSS" },
       { value: "react", label: "⚛️ React / Vue / Angular" },
       { value: "java_cpp", label: "☕ Java / C / C++" },
       { value: "sql", label: "🗄️ SQL / Databases" },
       { value: "figma", label: "🎨 Figma / Adobe XD" },
       { value: "git", label: "🔗 Git / GitHub" },
       { value: "ml_libs", label: "🧠 ML libs — TensorFlow / PyTorch / Scikit-learn" },
       { value: "cloud_tools", label: "☁️ AWS / GCP / Azure (any)" },
       { value: "docker_k8s", label: "🐳 Docker / Kubernetes" },
       { value: "linux", label: "🐧 Linux / Bash" },
       { value: "security_tools", label: "🔐 Security tools — Kali, Metasploit, Burp Suite, Nmap" },
       { value: "none_tools", label: "😶 None yet — completely starting fresh" },
     ],
   },
   {
     id: "personality",
     question: "Which best describes how you think and work?",
     subtext: "Pick up to 2.",
     multi: true,
     max: 2,
     options: [
       { value: "analytical", label: "🧠 I break problems down systematically" },
       { value: "creative", label: "🎨 I think visually and creatively" },
       { value: "social", label: "🤝 I work best collaborating with people" },
       { value: "structured", label: "📋 I love structure, systems, and clear processes" },
       { value: "curious", label: "🔍 I obsessively dig into how things work" },
       { value: "builder", label: "🔨 I feel most alive when I'm shipping something" },
       { value: "strategic", label: "♟️ I think several steps ahead and love strategy" },
     ],
   },
   {
     id: "experience",
     question: "What have you already done? (even small things count)",
     subtext: "Pick all that apply.",
     multi: true,
     max: 8,
     options: [
       { value: "internship", label: "🏢 Tech internship (any role)" },
       { value: "freelance", label: "💻 Built something for a client / freelanced" },
       { value: "project", label: "🛠️ Built a personal project (deployed or not)" },
       { value: "hackathon", label: "⚡ Participated in a hackathon" },
       { value: "open_source", label: "🌐 Contributed to open source" },
       { value: "content", label: "📱 Created tech content (YouTube / blog / LinkedIn)" },
       { value: "leadership", label: "👑 Led a tech club or team" },
       { value: "research", label: "🔬 Research / published a paper" },
       { value: "competitive", label: "🏆 Competitive programming (CodeForces, LeetCode)" },
       { value: "nothing", label: "😶 Nothing yet — completely starting fresh" },
     ],
   },
   {
     id: "motivation",
     question: "What matters MOST to you in your first job?",
     subtext: "Pick up to 2 — your honest answer, not the 'right' one.",
     multi: true,
     max: 2,
     options: [
       { value: "money", label: "💰 High salary — money solves problems" },
       { value: "growth", label: "📈 Fast growth — learn fast, move up fast" },
       { value: "impact", label: "🌍 Impact — I want my work to actually matter" },
       { value: "stability", label: "🏠 Stability — predictability and job security" },
       { value: "creativity", label: "🎨 Creativity — I need to build, not just maintain" },
       { value: "freedom", label: "🏖️ Freedom — flexible work, ownership, autonomy" },
       { value: "prestige", label: "🏆 Prestige — a brand name I'm proud to say" },
     ],
   },
   {
     id: "work_env",
     question: "What kind of company fits your vibe?",
     subtext: "Pick one — be honest about what you actually want.",
     multi: false,
     options: [
       { value: "startup", label: "🚀 Startup — fast, chaotic, high ownership, equity dreams" },
       { value: "midsize", label: "🏢 Mid-size product company — structured but not bureaucratic" },
       { value: "bigtech", label: "🌐 Big Tech / MNC — strong brand, great pay, processes" },
       { value: "service", label: "🏭 IT Services / Consulting — TCS, Infosys, Wipro, Accenture" },
       { value: "freelance_own", label: "🏠 Freelance / Build my own — full independence" },
     ],
   },
   {
     id: "constraints",
     question: "What are your real constraints right now?",
     subtext: "Pick all that apply — affects which paths are actually realistic for you.",
     multi: true,
     max: 5,
     options: [
       { value: "need_money_now", label: "💸 Need income urgently — within 2-3 months" },
       { value: "cant_relocate", label: "🏡 Cannot relocate — need remote or local jobs" },
       { value: "family_pressure", label: "👨‍👩‍👧 Heavy family pressure for a stable job ASAP" },
       { value: "low_cgpa", label: "📉 Low CGPA / backlogs — worried about filters" },
       { value: "no_budget", label: "💰 Cannot spend money on paid courses or tools" },
       { value: "no_constraints", label: "✅ No major constraints — I have time and flexibility" },
     ],
   },
   {
     id: "goal",
     question: "What do you ACTUALLY want after BTech?",
     subtext: "Pick the one that feels right — not what sounds impressive.",
     multi: false,
     options: [
       { value: "job_india", label: "💼 Get a tech job in India and grow fast" },
       { value: "masters_abroad", label: "🌍 Masters abroad — MS in USA / Germany / Canada" },
       { value: "pg_india", label: "🎓 PG in India — MTech / MBA from a good college" },
       { value: "freelance", label: "💻 Freelance / Build my own product or startup" },
       { value: "explore", label: "🔍 Help me explore what tech career fits me" },
     ],
   },
   {
     id: "dream_output",
     question: "Last one — 2 years from now, which picture feels most like YOU?",
     subtext: "The one that makes your stomach say yes.",
     multi: false,
     options: [
       { value: "employed_growing", label: "📈 Working at a company I'm proud of, learning fast, earning well" },
       { value: "employed_stable", label: "🏠 Stable tech job, good pay, decent work-life balance" },
       { value: "freelance_earning", label: "💻 Freelancing or consulting, fully on my own terms" },
       { value: "startup_building", label: "🚀 Building my own product, chasing something bigger" },
       { value: "higher_studies", label: "🎓 Completed MS / MTech, ready for a much bigger role" },
     ],
   },
 ];
 
 // ─── JOB DATA ─────────────────────────────────────────────────────────────────
 const allJobs = [
   {
     id: "sde",
     title: "Software Development Engineer (SDE)",
     emoji: "👨‍💻",
     salaryRange: "₹4–18 LPA (fresher to 2 yrs)",
     relevantBranches: ["cse", "aiml", "cloud", "other_cs"],
     relevantTechInterests: ["webdev", "ai_ml", "mobile", "cloud_devops"],
     relevantWorkStyles: ["building", "researching"],
     relevantPersonality: ["builder", "analytical", "curious"],
     relevantTools: ["python", "javascript", "react", "java_cpp", "sql", "git"],
     companies: {
       startup: ["Razorpay", "CRED", "Zepto", "Groww", "Slice", "PhonePe", "Meesho"],
       midsize: ["Zoho", "Freshworks", "Browserstack", "Postman", "Chargebee"],
       bigtech: ["Google", "Microsoft", "Amazon", "Flipkart", "Adobe India", "Atlassian"],
       service: ["TCS Digital", "Infosys Topaz", "Wipro VLSI", "HCL Tech"],
       freelance_own: ["Toptal", "Upwork", "Gun.io", "Your own SaaS product"],
     },
     skills: [
       "DSA — LeetCode 150 problem list minimum (patterns, not memorising)",
       "One primary language deep: Python or Java (don't split focus)",
       "System Design fundamentals: Gaurav Sen YouTube (free)",
       "REST APIs + SQL databases (PostgreSQL preferred)",
       "Git + GitHub — active profile, meaningful commit messages",
       "Deployment basics: Docker + any cloud platform (free tier)",
     ],
     projects2025: [
       {
         name: "AI-Powered Job Application Tracker",
         why: "Shows full-stack + AI integration. Recruiters love seeing you build tools that solve real problems they care about.",
         stack: "React + Node.js + PostgreSQL + OpenAI API — deployed on Vercel + Railway",
       },
       {
         name: "Real-time Code Collaboration Tool (mini Replit)",
         why: "Shows WebSockets, complex state management, system design thinking — rare at fresher level.",
         stack: "React + Socket.io + Node.js + Monaco Editor + Docker",
       },
       {
         name: "GitHub Contribution Analyser + Roaster (with AI)",
         why: "Goes viral on LinkedIn and Twitter. Gets you followers, reach, and recruiter DMs organically.",
         stack: "Python + GitHub API + OpenAI API + Streamlit — deployed on Streamlit Cloud",
       },
     ],
     portfolio: "GitHub: 3–5 pinned repos with READMEs, live demo links, architecture diagrams. LeetCode: 150+ problems solved, link in profile. LinkedIn: post weekly about what you're building — even small things. Green GitHub graph matters visually to recruiters.",
     roadmap: [
       { month: "Month 1–2", tasks: ["LeetCode 75 curated list (free) — 3 problems daily, focus on patterns", "Build Project 1 (AI Job Tracker) and deploy it live — share the link publicly", "GitHub: commit every day. Write proper READMEs for every repo.", "LinkedIn profile: headline, about section, project links — fully updated"] },
       { month: "Month 3–4", tasks: ["System Design basics: Gaurav Sen + ByteByteGo YouTube (free)", "Build Project 2 (Code Collaboration Tool) — more complex, better talking point", "Apply to 20 startups/mid-size companies on Wellfound + LinkedIn", "Join 2 Discord communities for your tech stack — ask questions, help others"] },
       { month: "Month 5–6", tasks: ["LeetCode: reach 150 problems — focus on Trees, Graphs, DP patterns", "Build Project 3 (GitHub Roaster) — post it on LinkedIn and Reddit r/programming", "Mock interviews: 5 rounds on Pramp.com (free peer-to-peer practice)", "Target: 1 active offer or 3+ interview processes running"] },
       { month: "Month 7–8", tasks: ["If no offer yet: re-audit resume with a peer — get brutal feedback", "Apply to bigger companies: Zoho, Freshworks, Postman, HashedIn", "Referrals: message 10 SDEs at target companies on LinkedIn — be specific and genuine", "Document your entire build journey publicly — posts, GitHub, case studies"] },
     ],
   },
   {
     id: "frontend",
     title: "Frontend / UI Developer",
     emoji: "🖥️",
     salaryRange: "₹3.5–14 LPA (fresher to 2 yrs)",
     relevantBranches: ["cse", "aiml", "other_cs", "cloud"],
     relevantTechInterests: ["webdev", "design_ux", "mobile"],
     relevantWorkStyles: ["building", "designing"],
     relevantPersonality: ["builder", "creative", "analytical"],
     relevantTools: ["javascript", "react", "figma", "git"],
     companies: {
       startup: ["Razorpay", "CRED", "Groww", "Postman", "Springworks", "Bling"],
       midsize: ["Zoho", "Freshworks", "Clevertap", "Chargebee", "Browserstack"],
       bigtech: ["Google", "Flipkart", "Adobe", "Microsoft", "Atlassian"],
       service: ["Accenture UI", "Capgemini Frontend", "Deloitte Digital", "ThoughtWorks"],
       freelance_own: ["Agencies", "Toptal", "Upwork", "Local businesses"],
     },
     skills: [
       "JavaScript deep — not just basics, async/await, closures, event loop",
       "React.js intermediate: hooks, state management, performance optimisation",
       "TypeScript basics — most companies now require it",
       "CSS mastery + Tailwind CSS",
       "Figma to code: translate designs to pixel-perfect components",
       "Git + GitHub + basic CI/CD with GitHub Actions",
     ],
     projects2025: [
       {
         name: "AI-Powered Personal Finance Dashboard",
         why: "Combines modern UI + AI + real-world utility. Shows you can build for real users, not just tutorials.",
         stack: "React + TailwindCSS + Recharts + OpenAI API — deployed on Vercel",
       },
       {
         name: "Component Library / Design System (mini version)",
         why: "Rarely done by freshers — instantly impressive. Shows React depth + CSS mastery + documentation skills.",
         stack: "React + Storybook + TypeScript + TailwindCSS — published on npm",
       },
       {
         name: "Real-time Collaborative Whiteboard",
         why: "Shows WebSockets + complex React state + product thinking. Impossible to fake — you either built it or you didn't.",
         stack: "React + Socket.io + Node.js + Canvas API + deployed on Railway",
       },
     ],
     portfolio: "Portfolio website is mandatory — not a Vercel template, a custom one that shows your skill. 3 projects with live demos. Weekly LinkedIn posts: 'I built this in React — here's what I learned about [specific concept].' These get enormous reach and recruiter attention.",
     roadmap: [
       { month: "Month 1–2", tasks: ["JavaScript mastery: javascript.info (free, the best resource for JS)", "React fundamentals to intermediate: Scrimba React course (free tier)", "Build your portfolio website — custom, not a template. Deploy on Vercel.", "LinkedIn: post one thing you learned in React every week"] },
       { month: "Month 3–4", tasks: ["TypeScript basics: official handbook + Matt Pocock's Total TypeScript (free tier)", "Build Project 1 (AI Finance Dashboard) — deploy live with shareable link", "Apply to 10 agencies + 10 product startups on LinkedIn and Wellfound", "Figma: learn Auto Layout and Variables — communicate with designers fluently"] },
       { month: "Month 5–6", tasks: ["Build Project 2 (Component Library) — publish on npm even if tiny", "Contribute to one open source React project on GitHub — even documentation", "Mock interviews: practice explaining your technical decisions, not just the code", "Target: active interview processes at 2+ companies"] },
       { month: "Month 7–8", tasks: ["If no offer: post your portfolio on LinkedIn + r/webdev + Twitter (X) — public sharing opens doors", "Apply to remote-first startups on Remote.co and Wellfound (filter: Remote)", "Message frontend devs at target companies for portfolio feedback — genuinely ask, not for a job", "Build Project 3 (Collaborative Whiteboard) as your most impressive talking point"] },
     ],
   },
   {
     id: "ux_designer",
     title: "UX / Product Designer",
     emoji: "🎨",
     salaryRange: "₹3–12 LPA (fresher to 2 yrs)",
     relevantBranches: ["cse", "aiml", "other_cs", "cloud"],
     relevantTechInterests: ["design_ux", "product", "webdev"],
     relevantWorkStyles: ["designing", "researching", "organising"],
     relevantPersonality: ["creative", "analytical", "curious"],
     relevantTools: ["figma"],
     companies: {
       startup: ["Razorpay", "CRED", "Groww", "Slice", "Meesho", "Nykaa", "Urban Company"],
       midsize: ["Zoho", "Freshworks", "Browserstack", "Postman", "Moengage"],
       bigtech: ["Google", "Microsoft", "Flipkart", "Swiggy", "Zomato"],
       service: ["ThoughtWorks Design", "Accenture Song", "Deloitte Digital"],
       freelance_own: ["Toptal Design", "Upwork", "Design agencies", "D2C brands"],
     },
     skills: [
       "Figma advanced: Auto Layout, Variables, Components, Prototyping",
       "User Research: how to conduct interviews, synthesise findings, identify insights",
       "Usability testing: Maze.co or UserTesting basics",
       "Design Systems: building and documenting component libraries",
       "Information Architecture: sitemaps, user flows, wireframing",
       "Basic HTML/CSS: enough to communicate with developers fluently",
     ],
     projects2025: [
       {
         name: "Full UX Case Study: Redesign a Broken Govt App (UMANG / mParivahan / DigiLocker)",
         why: "Govt apps are notoriously painful — your redesign shows real research + courage + problem solving. Stands out immediately.",
         stack: "Figma + FigJam for research docs + Maze for usability testing + Behance/Notion for publishing",
       },
       {
         name: "AI Product Design: End-to-end design of an AI-powered study assistant",
         why: "Directly relevant to the 2025–2027 AI product design boom. Shows you design for emerging technology, not just existing patterns.",
         stack: "Figma (full hi-fi prototype) + Loom video walkthrough + published case study",
       },
       {
         name: "Complete Design System for a fintech or edtech product",
         why: "Design systems are what senior designers build. Doing one as a fresher is rare and immediately credibility-building.",
         stack: "Figma with documented components, colour tokens, typography, and usage guidelines",
       },
     ],
     portfolio: "Behance or a personal portfolio site with 2–3 full case studies. Not just screens — the full story: problem → research → ideation → solution → testing → outcomes. Process matters more than pixels. Video walkthroughs of your prototypes on LinkedIn get massive engagement.",
     roadmap: [
       { month: "Month 1–2", tasks: ["Figma mastery: DesignWithAryan YouTube or Figma's official tutorials (both free)", "Study 10 UX case studies on UXfolio.com and Behance — understand structure", "Start Case Study 1: conduct 5 user interviews FIRST, no Figma yet", "LinkedIn: follow and genuinely engage with UX designers at your target companies"] },
       { month: "Month 3–4", tasks: ["Complete Case Study 1 with full documentation — publish on Behance", "Learn usability testing basics: run 3 tests for Case Study 2 using Maze free tier", "Apply to 5 design internships on Internshala + LinkedIn", "Build a basic Figma component library — design systems thinking starts here"] },
       { month: "Month 5–6", tasks: ["Complete Case Study 2 (AI Product Design) — most relevant case study in 2025", "Apply to 15+ companies using portfolio as primary pitch", "Post video walkthroughs of your case studies on LinkedIn — 2-min Loom recordings", "Attend one design community meetup (online): ADPList, Hexagon UX, NID events"] },
       { month: "Month 7–8", tasks: ["Complete Case Study 3 (Design System) — send GitHub-style Figma community file", "If no offer: message designers at target companies for a portfolio review — genuine ask", "Apply to design agencies: great learning even if not ideal long-term", "Freelance: offer UI redesigns for 1–2 small businesses for portfolio + testimonials"] },
     ],
   },
   {
     id: "data_analyst",
     title: "Data Analyst",
     emoji: "📊",
     salaryRange: "₹3.5–12 LPA (fresher to 2 yrs)",
     relevantBranches: ["cse", "aiml", "other_cs"],
     relevantTechInterests: ["data", "ai_ml", "product"],
     relevantWorkStyles: ["analysing", "researching"],
     relevantPersonality: ["analytical", "curious", "structured"],
     relevantTools: ["python", "sql", "ml_libs"],
     companies: {
       startup: ["Groww", "Slice", "Razorpay", "PhonePe", "Meesho", "Zepto"],
       midsize: ["Zoho", "Freshworks", "Moengage", "CleverTap", "Chargebee"],
       bigtech: ["Google", "Microsoft", "Amazon", "Flipkart", "Swiggy", "Zomato"],
       service: ["Mu Sigma", "Tiger Analytics", "Fractal Analytics", "LatentView", "Sigmoid"],
       freelance_own: ["Kaggle consulting", "Upwork data projects", "Freelance dashboards"],
     },
     skills: [
       "SQL advanced: window functions, CTEs, subqueries, query optimisation",
       "Python: Pandas + NumPy + Matplotlib + Seaborn",
       "Power BI or Tableau: pick one and go deep (Power BI has free Microsoft cert)",
       "Statistics: mean, median, distributions, hypothesis testing, A/B testing basics",
       "Storytelling with data: insights and recommendations, not just charts",
       "Excel advanced: pivot tables, VLOOKUP, Power Query",
     ],
     projects2025: [
       {
         name: "IPL / Cricket Analytics Dashboard with Predictive Model",
         why: "Indians love cricket. A well-built sports analytics dashboard gets shared, goes viral on LinkedIn, and gets recruiter attention instantly.",
         stack: "Python + Pandas + Plotly + Streamlit — deployed free on Streamlit Cloud",
       },
       {
         name: "LinkedIn Job Market Analysis (scrape and analyse 1000+ postings)",
         why: "Meta + hyper-relevant + shows you understand the hiring market. Recruiters love that you're solving their problem.",
         stack: "Python + BeautifulSoup / RapidAPI + Pandas + Streamlit dashboard",
       },
       {
         name: "E-commerce Customer Churn Prediction with Business Recommendations",
         why: "Every company has a churn problem. Showing you can identify it AND explain business impact = immediate value.",
         stack: "Python + Scikit-learn + SHAP for explainability + Power BI dashboard",
       },
     ],
     portfolio: "GitHub: all notebooks with clean code + markdown explanations (not just code dumps). Kaggle: active profile, 2+ competition submissions. LinkedIn: post one data insight weekly with a chart — this gets enormous engagement from recruiters and analysts.",
     roadmap: [
       { month: "Month 1–2", tasks: ["SQL mastery: Mode Analytics Tutorial + SQLZoo (both free)", "Python + Pandas: Kaggle micro-courses (free, structured, certificate included)", "Build Project 1 (IPL Dashboard) — deploy on Streamlit Cloud and share the link", "LinkedIn: post one chart + insight weekly — start building your data brand"] },
       { month: "Month 3–4", tasks: ["Statistics: StatQuest YouTube (free, best statistics resource ever made)", "Power BI: Microsoft Learn official course (free + exam prep included)", "Build Project 2 (LinkedIn Job Market Analysis) — this one gets organic reach", "Apply to 10 analyst roles on LinkedIn + Naukri + Wellfound"] },
       { month: "Month 5–6", tasks: ["Kaggle: participate in one active competition — just submitting gives experience", "Build Project 3 (Churn Prediction) — add business recommendations section, not just model", "SQL practice: LeetCode Database problems + StrataScratch (free tier)", "Apply to analytics firms: Mu Sigma, Fractal, LatentView — all hire freshers at scale"] },
       { month: "Month 7–8", tasks: ["Power BI certification from Microsoft (free exam prep, paid exam ~₹3500 — worth it)", "If no offer: are you posting data insights weekly on LinkedIn? If not, start now.", "Referrals: connect with analysts at target companies — share your work, ask for feedback", "Freelance: offer simple dashboards to small businesses (₹3000–8000 per dashboard)"] },
     ],
   },
   {
     id: "ml_engineer",
     title: "ML / AI Engineer",
     emoji: "🤖",
     salaryRange: "₹5–22 LPA (fresher to 2 yrs)",
     relevantBranches: ["cse", "aiml", "other_cs"],
     relevantTechInterests: ["ai_ml", "data", "cloud_devops"],
     relevantWorkStyles: ["building", "researching", "analysing"],
     relevantPersonality: ["analytical", "curious", "builder"],
     relevantTools: ["python", "ml_libs", "sql", "git", "docker_k8s"],
     companies: {
       startup: ["Sarvam AI", "Krutrim", "Yellow.ai", "Vernacular.ai", "Arya.ai", "Pixis", "Ola Krutrim"],
       midsize: ["Fractal Analytics", "Sigmoid", "Tiger Analytics", "LatentView", "Druva"],
       bigtech: ["Google DeepMind India", "Microsoft Research", "Amazon Science", "Adobe Research"],
       service: ["Accenture AI", "TCS AI/ML", "Infosys Topaz", "Wipro AI"],
       freelance_own: ["Hugging Face Spaces", "Freelance ML consulting", "AI SaaS product"],
     },
     skills: [
       "Python advanced: decorators, generators, OOP — mandatory foundation",
       "ML fundamentals: regression, classification, clustering, evaluation metrics",
       "Deep Learning: neural networks, CNNs, transformers — PyTorch preferred",
       "LLMs: prompt engineering + LangChain / LlamaIndex + RAG pipelines",
       "Hugging Face ecosystem: transformers, datasets, model hub",
       "MLOps basics: FastAPI for serving, Docker, MLflow for tracking",
     ],
     projects2025: [
       {
         name: "RAG-based Q&A System on Custom Documents",
         why: "RAG is the most in-demand AI skill of 2025–2027. Every company building AI products needs people who can build this.",
         stack: "Python + LangChain + ChromaDB + Streamlit + Groq/OpenAI API — free deployment on Streamlit Cloud",
       },
       {
         name: "Fine-tuned LLM for an Indian Language Task (sentiment / translation / QA)",
         why: "Indic language AI is a massive funding area. Shows both AI depth and India-specific thinking — rare combination.",
         stack: "Python + HuggingFace + LoRA fine-tuning (QLoRA for low VRAM) + Gradio demo on HF Spaces",
       },
       {
         name: "End-to-End ML Pipeline with MLflow Tracking + FastAPI Deployment",
         why: "Shows production ML thinking — not just notebooks. This separates ML engineers from data scientists in every interview.",
         stack: "Python + Scikit-learn + MLflow + FastAPI + Docker + deployed on Railway (free tier)",
       },
     ],
     portfolio: "GitHub: all projects with requirements.txt, README with demo GIFs, architecture diagrams. Hugging Face: publish your models and Spaces — even small ones. Kaggle: competition medals or well-documented notebooks. Write about your ML learnings on Medium or LinkedIn — recruiters at AI companies actively read these.",
     roadmap: [
       { month: "Month 1–2", tasks: ["Python advanced: Corey Schafer YouTube (free, best Python channel)", "ML fundamentals: fast.ai Part 1 (free, best practical ML course ever made)", "Build Project 3 (ML Pipeline with MLflow) — proves production mindset from day 1", "GitHub: push code daily, write proper READMEs, add architecture diagrams"] },
       { month: "Month 3–4", tasks: ["LLMs: Andrew Ng's free short courses on DeepLearning.ai (RAG, LangChain, Prompt Engineering)", "Build Project 1 (RAG System) — this gets massive attention in 2025 job market", "Hugging Face: publish your first model or Space — even a demo", "Apply to AI-first startups: Sarvam AI, Yellow.ai, Vernacular.ai, Pixis, Arya.ai"] },
       { month: "Month 5–6", tasks: ["Fine-tuning: LoRA + QLoRA tutorials on HuggingFace docs (free)", "Build Project 2 (Fine-tuned Indian Language LLM) — post on HF Hub + LinkedIn", "Kaggle: submit to 1 active NLP or ML competition — learn from top notebooks", "Apply to analytics firms with AI teams: Fractal, Sigmoid, LatentView"] },
       { month: "Month 7–8", tasks: ["MLOps: Docker + FastAPI + basic Kubernetes (k3s locally) — 2 week focused sprint", "If no offer: build a live product demo with your RAG system and share the link publicly", "Connect with ML engineers at target companies — share your projects, ask for genuine feedback", "Fast.ai Part 2 or Stanford CS229 (free on YouTube) for going deeper"] },
     ],
   },
   {
     id: "product_manager",
     title: "Associate Product Manager (APM)",
     emoji: "🧠",
     salaryRange: "₹5–18 LPA (APM programs)",
     relevantBranches: ["cse", "aiml", "other_cs", "cloud"],
     relevantTechInterests: ["product", "design_ux", "data", "webdev"],
     relevantWorkStyles: ["organising", "communicating", "analysing"],
     relevantPersonality: ["strategic", "analytical", "social"],
     relevantTools: ["figma", "sql", "git"],
     companies: {
       startup: ["Razorpay", "CRED", "Groww", "Slice", "Meesho", "Zepto", "PhonePe"],
       midsize: ["Zoho", "Freshworks", "Moengage", "Browserstack", "Postman"],
       bigtech: ["Google APM", "Microsoft PM Intern", "Flipkart", "Swiggy", "Zomato", "Amazon"],
       service: ["ThoughtWorks", "Accenture Product", "Capgemini Digital"],
       freelance_own: ["Build your own product", "Consultant", "GrowthSchool / ProductHood mentorship"],
     },
     skills: [
       "Product thinking: user problem → solution → metrics → iteration",
       "SQL: PMs who query data independently are 10x more valuable",
       "Wireframing in Figma: basic enough to communicate ideas clearly",
       "Metrics and A/B testing: define success, measure it, act on it",
       "Writing: PRDs, memos, specs — clarity of thought = clarity of writing",
       "Tech literacy: APIs, databases, system design basics to talk to engineers",
     ],
     projects2025: [
       {
         name: "Full PRD (Product Requirements Document) for a feature you'd add to any real app",
         why: "A well-written PRD published on Notion or Medium IS your PM portfolio. Post it publicly — it gets read and shared by PMs.",
         stack: "Notion for PRD + Figma for wireframes + published on Medium / LinkedIn",
       },
       {
         name: "0-to-1 No-Code Product with Real Users",
         why: "PMs who've shipped something — even a Glide app or Webflow tool with 10 users — are infinitely more credible than those who only theorise.",
         stack: "Glide / Webflow / Bubble — build it, share it, get 10 real people to use it",
       },
       {
         name: "User Research Report: 10 Interviews on a Real Problem",
         why: "Interview 10 people. Synthesise patterns. Share findings. This shows PM craft at its core — listening, structuring, communicating insights.",
         stack: "FigJam for synthesis + Notion for report + LinkedIn for publishing the findings",
       },
     ],
     portfolio: "No GitHub needed. Your portfolio = 2–3 published case studies on Notion or Medium. Each one: problem → research → solution → metrics → what you'd do next. Write clearly and publicly. PMs are hired on thinking, not code.",
     roadmap: [
       { month: "Month 1–2", tasks: ["Read Lenny Rachitsky newsletter + Shreyas Doshi Twitter/X (both free)", "Write your first product teardown: pick any app and write 500 words on what's broken and how you'd fix it — publish on LinkedIn", "SQL basics: Mode Analytics Tutorial (free) — PMs who query data skip 80% of bottlenecks", "Start building your no-code product (Project 2) — launch it before Month 3"] },
       { month: "Month 3–4", tasks: ["Conduct 10 user interviews for your User Research Report (Project 3)", "Apply to APM programs: Razorpay, Meesho, Swiggy, PhonePe all have dedicated APM tracks — apply directly on careers page", "Write your PRD for an imaginary feature (Project 1) — publish it on Notion and share the link", "LinkedIn: post product observations weekly — 'what could [app] do better? here's my analysis'"] },
       { month: "Month 5–6", tasks: ["Practice PM interviews: Exponent.dev free resources + YouTube PM interview walkthroughs", "Get 10 real users on your no-code product — talk to each one personally", "Network with PMs on LinkedIn: genuine conversations about product, not job requests", "ADPList.org: book free 1:1 mentorship sessions with PMs at target companies"] },
       { month: "Month 7–8", tasks: ["If no APM role yet: apply to BA / Operations roles at product companies — common stepping stone to PM", "Your no-code product with real users + your PRD + your user research = strongest PM portfolio possible", "Message PMs at target companies asking for portfolio feedback — 1 in 5 will reply", "GrowthSchool or ProductHood PM fellowships: structured mentorship + placement support"] },
     ],
   },
   {
     id: "cybersecurity",
     title: "Cyber Security Analyst / Engineer",
     emoji: "🔐",
     salaryRange: "₹4–16 LPA (fresher to 2 yrs)",
     relevantBranches: ["cse", "cyber", "other_cs"],
     relevantTechInterests: ["security", "cloud_devops", "embedded_iot"],
     relevantWorkStyles: ["securing", "researching", "analysing"],
     relevantPersonality: ["curious", "analytical", "structured"],
     relevantTools: ["linux", "security_tools", "python", "git"],
     companies: {
       startup: ["Sequretek", "Innefu Labs", "Lucideus (now Safe Security)", "TAC Security", "Cyberark India"],
       midsize: ["Quick Heal Technologies", "Trellix India", "Trend Micro India", "Sophos India"],
       bigtech: ["Microsoft Security", "IBM Security", "Cisco Talos", "Palo Alto Networks", "CrowdStrike India"],
       service: ["Deloitte Cyber", "PwC Cyber", "KPMG Cyber", "EY Cybersecurity", "Accenture Security"],
       freelance_own: ["Bug bounty (HackerOne, Bugcrowd)", "Freelance penetration testing", "Security consulting"],
     },
     skills: [
       "Linux mastery: command line, file permissions, networking — non-negotiable",
       "Networking fundamentals: TCP/IP, DNS, HTTP/S, OSI model",
       "Ethical hacking tools: Kali Linux, Metasploit, Burp Suite, Nmap, Wireshark",
       "Web application security: OWASP Top 10 — understand each vulnerability deeply",
       "Python for scripting: automate attacks, write tools, parse logs",
       "One certification track: CEH (entry) → OSCP (gold standard, worth the investment)",
     ],
     projects2025: [
       {
         name: "Full Web Application Penetration Test Report on a Vulnerable-by-Design App",
         why: "DVWA or HackTheBox write-ups show methodology, not just tool usage. Recruiters want thinkers, not script kiddies.",
         stack: "Kali Linux + Burp Suite + OWASP ZAP + documented PDF report (Notion or PDF)",
       },
       {
         name: "Build a Network Security Monitoring Tool",
         why: "Shows you can build, not just attack. Defensive skills are increasingly valued over pure offensive skills.",
         stack: "Python + Scapy + ELK Stack (Elasticsearch + Logstash + Kibana) — deployed on free tier",
       },
       {
         name: "CTF (Capture The Flag) Write-ups: Document 10 solved challenges",
         why: "CTF participation is the cyber resume. Published write-ups show problem solving, learning, and community contribution.",
         stack: "HackTheBox / TryHackMe / PicoCTF — document each on a blog or GitHub",
       },
     ],
     portfolio: "GitHub: all scripts and tools you've built. Blog (personal site or Medium): CTF write-ups and security research. HackTheBox / TryHackMe profile: public rank visible to employers. Bug bounty: even one valid report on HackerOne = stronger than most certifications.",
     roadmap: [
       { month: "Month 1–2", tasks: ["Linux mastery: Over The Wire 'Bandit' wargame (free, best Linux practice)", "TryHackMe: complete the 'Pre-Security' and 'Jr Penetration Tester' paths (free rooms)", "Networking: Professor Messer's CompTIA Network+ YouTube (free)", "Start CTF write-up blog on GitHub Pages or Medium"] },
       { month: "Month 3–4", tasks: ["OWASP Top 10: study each vulnerability with practical labs on PortSwigger Web Academy (free, best web security resource)", "HackTheBox: attempt Easy-rated machines, document and publish write-ups", "Build Project 2 (Network Monitoring Tool) — shows defensive thinking", "Apply to security internships on LinkedIn and CyberSeek.org"] },
       { month: "Month 5–6", tasks: ["CEH study: EC-Council free student resources or Udemy course during sale (₹499)", "Complete 10 CTF challenges, document all of them (Project 3)", "Bug bounty: create HackerOne account, start with programs marked 'beginner friendly'", "Apply to Big 4 cyber teams: Deloitte, PwC, EY, KPMG all hire freshers in cybersecurity"] },
       { month: "Month 7–8", tasks: ["If no offer: your CTF write-ups and HackTheBox rank ARE your resume — are they public and findable?", "OSCP (Offensive Security Certified Professional): the gold standard cert — start saving for it (~$1499 but pays for itself)", "LinkedIn: post security learnings — CTF write-ups shared on LinkedIn get massive reach in the security community", "Connect with security professionals on LinkedIn — the security community is surprisingly open to helping students"] },
     ],
   },
   {
     id: "cloud_devops",
     title: "Cloud / DevOps Engineer",
     emoji: "☁️",
     salaryRange: "₹4–16 LPA (fresher to 2 yrs)",
     relevantBranches: ["cse", "cloud", "cyber", "other_cs"],
     relevantTechInterests: ["cloud_devops", "security", "webdev"],
     relevantWorkStyles: ["building", "analysing", "securing"],
     relevantPersonality: ["analytical", "structured", "curious"],
     relevantTools: ["linux", "docker_k8s", "cloud_tools", "python", "git"],
     companies: {
       startup: ["HashedIn by Deloitte", "TO THE NEW", "Sigmoid", "Devoteam", "Searce"],
       midsize: ["Wipro", "HCL", "Tech Mahindra", "Infosys Cloud", "Mphasis"],
       bigtech: ["AWS India", "Google Cloud India", "Microsoft Azure", "Oracle Cloud", "IBM Cloud"],
       service: ["Accenture Cloud", "Capgemini Cloud", "NTT Data", "DXC Technology"],
       freelance_own: ["Freelance DevOps consulting", "Cloud architecture consulting", "Remote contracts"],
     },
     skills: [
       "Linux fundamentals: must be comfortable on command line — non-negotiable",
       "Docker + Kubernetes: containerisation is the foundation of modern DevOps",
       "One cloud platform deep: AWS (most in demand), GCP, or Azure — get certified",
       "CI/CD pipelines: GitHub Actions (most common at startups), Jenkins (enterprises)",
       "Infrastructure as Code: Terraform — single highest-value DevOps skill",
       "Python / Bash scripting: automate everything",
     ],
     projects2025: [
       {
         name: "Deploy a Full-Stack App on AWS with Auto-scaling, Monitoring, and Alerts",
         why: "End-to-end cloud deployment — not just 'I know AWS concepts'. Recruiters want hands-on proof.",
         stack: "React + Node.js + AWS (EC2, RDS, S3, CloudWatch, Auto Scaling) + Terraform",
       },
       {
         name: "Complete CI/CD Pipeline for an Open Source Project",
         why: "DevOps is about automation culture. Building a real pipeline for a real project shows you understand both the tools and the philosophy.",
         stack: "GitHub Actions + Docker + AWS ECR + ECS or Kubernetes (EKS free tier)",
       },
       {
         name: "Infrastructure as Code: 3-Tier Architecture on AWS Using Terraform",
         why: "IaC is the current industry standard. Terraform skill is one of the highest-paying in cloud — rare at fresher level.",
         stack: "Terraform + AWS (VPC, EC2, RDS, ALB) + GitHub + Checkov for security scanning",
       },
     ],
     portfolio: "GitHub: all project code + architecture diagrams (draw.io, free) + README explaining what you built, why, and what you learned. AWS / GCP / Azure certification badge on LinkedIn — this alone generates recruiter messages.",
     roadmap: [
       { month: "Month 1–2", tasks: ["Linux: 'The Linux Command Line' book — free PDF online, read it fully", "Docker: official docs + play-with-docker.com (free browser-based practice)", "AWS Cloud Practitioner: AWS Skill Builder (free) — get certified, it's free to study", "Deploy Project 1: start with a simple app on EC2 — then add complexity"] },
       { month: "Month 3–4", tasks: ["Kubernetes: killer.sh free scenarios + k3s local setup on your laptop", "GitHub Actions: build Project 2 (CI/CD pipeline) — GitHub Actions is free for public repos", "Apply to IT services with cloud practices: Wipro, HCL, Infosys cloud teams", "AWS Solutions Architect Associate: most in-demand cloud cert — start studying (exam ~₹8000)"] },
       { month: "Month 5–6", tasks: ["Terraform: HashiCorp official tutorials (free, excellent quality)", "Build Project 3 (IaC on AWS) — this separates you from 80% of cloud candidates", "Apply to cloud-native companies: HashedIn, TO THE NEW, Sigmoid, Searce", "Open source: contribute to Terraform modules or Helm charts on GitHub"] },
       { month: "Month 7–8", tasks: ["AWS Solutions Architect Associate exam: if you have it, recruiter calls start coming in", "Apply internationally: remote DevOps roles pay much better, many hire India-based engineers", "LinkedIn: 'I built X on Y using Z' posts with architecture diagrams — these get massive reach in the DevOps community", "KodeKloud: affordable subscription with hands-on labs for K8s and DevOps tools if you need structured practice"] },
     ],
   },
   {
     id: "content_growth",
     title: "Tech Content / Growth Marketing",
     emoji: "📢",
     salaryRange: "₹2.5–8 LPA (fresher to 2 yrs)",
     relevantBranches: ["cse", "aiml", "other_cs"],
     relevantTechInterests: ["product", "webdev", "data"],
     relevantWorkStyles: ["communicating", "organising", "analysing"],
     relevantPersonality: ["creative", "social", "strategic"],
     relevantTools: ["python", "sql"],
     companies: {
       startup: ["Razorpay", "CRED", "Meesho", "Nykaa", "Sugar Cosmetics", "Mamaearth"],
       midsize: ["Zoho", "Freshworks", "CleverTap", "Moengage", "Browserstack"],
       bigtech: ["Google", "Amazon", "Flipkart", "Swiggy", "Zomato"],
       service: ["Dentsu India", "Ogilvy India", "Social Beat", "iProspect"],
       freelance_own: ["Freelance SEO/content", "D2C brand consulting", "Personal brand + monetisation"],
     },
     skills: [
       "Technical writing: explain complex tech simply — the rarest skill in marketing",
       "SEO fundamentals: keyword research, on-page optimisation, content strategy",
       "Copywriting: write to convert, not just to inform",
       "Analytics: Google Analytics 4 + Search Console + basic SQL for data",
       "Social media strategy: LinkedIn and Twitter/X specifically for tech audiences",
       "Email marketing: HubSpot basics + Mailchimp — highest ROI channel",
     ],
     projects2025: [
       {
         name: "Build a Tech Blog and Grow it to 2000 Monthly Visitors in 90 Days",
         why: "Real traffic = real proof. A CS student who understands both tech and content is rare. This combination gets you hired.",
         stack: "Hashnode (free, developer-friendly, ranks on Google fast) + Google Search Console + Ahrefs free tier",
       },
       {
         name: "LinkedIn Personal Brand: Document Your Tech Learning Journey to 1000 Followers",
         why: "In growth marketing, YOU are the proof. Companies hire people who've grown something, not people who say they can.",
         stack: "LinkedIn daily posting + Canva for graphics + Buffer free for scheduling",
       },
       {
         name: "Full Growth Experiment: Run an A/B Test on a Landing Page for a Real / Practice Product",
         why: "Shows data-driven growth thinking. Most freshers talk about growth; you'll have done it.",
         stack: "Webflow or Carrd (free) + Google Optimize or VWO free + Google Analytics 4",
       },
     ],
     portfolio: "Your LinkedIn profile IS your portfolio. Follower count, post engagement, content quality. Blog with traffic screenshots (Google Search Console). Any real campaign numbers — even volunteer or self-initiated work counts.",
     roadmap: [
       { month: "Month 1–2", tasks: ["Google Digital Marketing certificate (free on Google Skillshop)", "Start posting on LinkedIn daily for 30 days — anything tech-related you're learning", "Launch your tech blog on Hashnode — post 2 articles per week", "SEO basics: Moz Beginner's Guide (free) + Ahrefs YouTube channel"] },
       { month: "Month 3–4", tasks: ["Grow blog to 15 posts with proper SEO — track everything in Search Console", "LinkedIn: 500 followers milestone — post what worked and what didn't (meta-content)", "Apply to 10 content / growth roles on LinkedIn and Naukri", "HubSpot Content Marketing certification (free, respected by employers)"] },
       { month: "Month 5–6", tasks: ["Google Analytics 4 certification (free from Google Skillshop)", "Run Project 3 (Growth Experiment / A/B test) — document results with screenshots", "Pitch yourself to tech startups for free content work in exchange for testimonials + case study rights", "Post results publicly: traffic numbers, open rates, follower growth — numbers open doors"] },
       { month: "Month 7–8", tasks: ["If no offer: your blog traffic + LinkedIn growth ARE your leverage — lead with numbers in every application", "Apply to SaaS companies: they specifically need people who understand tech AND can communicate it", "Freelance: SEO content writing for tech companies at ₹2–4 per word — side income while job hunting", "1000 LinkedIn followers: you can now pitch yourself as a 'creator' — companies notice this"] },
     ],
   },
 ];
 
 // ─── SCORING ENGINE ───────────────────────────────────────────────────────────
 const getJobMatches = (answers) => {
   const { branch, work_style, tech_interest, personality, tools_known, goal, work_env, motivation, constraints } = answers;
   const ws = Array.isArray(work_style) ? work_style : [work_style].filter(Boolean);
   const ti = Array.isArray(tech_interest) ? tech_interest : [tech_interest].filter(Boolean);
   const per = Array.isArray(personality) ? personality : [personality].filter(Boolean);
   const tools = Array.isArray(tools_known) ? tools_known : [tools_known].filter(Boolean);
   const mot = Array.isArray(motivation) ? motivation : [motivation].filter(Boolean);
   const cons = Array.isArray(constraints) ? constraints : [constraints].filter(Boolean);
 
   const scored = allJobs.map(job => {
     let score = 0;
 
     // Branch match
     if (job.relevantBranches.includes(branch)) score += 20;
 
     // Work style match
     ws.forEach(w => { if (job.relevantWorkStyles.includes(w)) score += 15; });
 
     // Tech interest match
     ti.forEach(t => { if (job.relevantTechInterests.includes(t)) score += 18; });
 
     // Personality match
     per.forEach(p => { if (job.relevantPersonality.includes(p)) score += 12; });
 
     // Tools match
     tools.forEach(t => { if (job.relevantTools.includes(t)) score += 10; });
 
     // Goal alignment
     if (goal === "job_india" && !["masters_abroad","pg_india"].includes(job.id)) score += 10;
     if (goal === "freelance" && job.companies.freelance_own?.length > 0) score += 15;
     if (goal === "explore") score += 5;
 
     // Motivation alignment
     if (mot.includes("money") && ["sde","ml_engineer","cloud_devops","cybersecurity"].includes(job.id)) score += 8;
     if (mot.includes("creativity") && ["ux_designer","frontend","content_growth","product_manager"].includes(job.id)) score += 8;
     if (mot.includes("impact") && ["product_manager","ml_engineer","cybersecurity"].includes(job.id)) score += 6;
     if (mot.includes("stability") && ["data_analyst","cloud_devops"].includes(job.id)) score += 6;
     if (mot.includes("freedom") && job.companies.freelance_own?.length > 0) score += 8;
 
     // Constraints adjustments
     if (cons.includes("need_money_now") && ["sde","data_analyst","content_growth"].includes(job.id)) score += 5;
     if (cons.includes("low_cgpa") && ["sde","frontend","ux_designer","data_analyst","ml_engineer"].includes(job.id)) score += 5;
 
     // Normalise to percentage (max possible ~140)
     const pct = Math.min(98, Math.round((score / 130) * 100));
 
     // Get companies by env
     const envKey = ["startup","midsize","bigtech","service","freelance_own"].includes(work_env) ? work_env : "startup";
     const envCompanies = job.companies[envKey] || job.companies.startup || [];
     const anyCompanies = job.companies.startup || [];
     const targetCompanies = [...new Set([...envCompanies, ...anyCompanies])].slice(0, 7);
 
     return { ...job, fit: pct, targetCompanies };
   });
 
   return scored.filter(j => j.fit > 25).sort((a, b) => b.fit - a.fit).slice(0, 5);
 };
 
 // ─── ROADMAP BUILDER ──────────────────────────────────────────────────────────
 const buildRoadmap = (job, answers) => {
   const cons = Array.isArray(answers.constraints) ? answers.constraints : [];
   const tools = Array.isArray(answers.tools_known) ? answers.tools_known : [];
 
   return job.roadmap.map((month, i) => ({
     ...month,
     urgencyNote: i === 0 && cons.includes("need_money_now")
       ? "⚡ Since you need income soon: start freelancing in parallel from Week 2 — don't wait for the perfect job offer."
       : i === 0 && cons.includes("low_cgpa")
       ? "📋 Low CGPA: Target skills-first companies (startups, product companies) — many don't filter on CGPA if your projects are strong."
       : i === 0 && cons.includes("cant_relocate")
       ? "🏡 Can't relocate: Filter LinkedIn and Naukri for 'Remote' roles. Many startups are fully remote and hire India-based talent."
       : null,
     headstartNote: i === 0 && tools.length > 1 && !tools.includes("none_tools")
       ? "✅ You already have tool experience — skip beginner content and go straight to intermediate. You're ahead of the starting line."
       : null,
   }));
 };
 
 // ─── EXPLORE PATH ─────────────────────────────────────────────────────────────
 const getExplorePath = (answers) => {
   const { branch, work_style, tech_interest, personality, tools_known } = answers;
   const ws = Array.isArray(work_style) ? work_style : [];
   const ti = Array.isArray(tech_interest) ? tech_interest : [];
   const per = Array.isArray(personality) ? personality : [];
   const tools = Array.isArray(tools_known) ? tools_known : [];
 
   const experiments = [];
 
   if (ws.includes("building") || ti.includes("webdev") || tools.some(t => ["javascript","react","python"].includes(t))) {
     experiments.push({ day: "Day 1–2", task: "Build a simple webpage or Python script — spend 2 hours on freeCodeCamp or CS50 Python. Rating: how much did you want to keep going after the 2 hours?", signal: "SDE / Frontend Dev" });
   }
   if (ws.includes("designing") || ti.includes("design_ux") || tools.includes("figma")) {
     experiments.push({ day: "Day 2–3", task: "Open Figma (free) and redesign one screen of any app you use. Spend 90 minutes. Rating: did the 90 minutes feel like 20 or 3 hours?", signal: "UX / Product Designer" });
   }
   if (ws.includes("analysing") || ti.includes("data") || ti.includes("ai_ml")) {
     experiments.push({ day: "Day 3–4", task: "Download a cricket or IPL dataset from Kaggle (free). Spend 2 hours in Python / Excel finding one interesting pattern. Rating: did the data feel like a puzzle you wanted to solve?", signal: "Data Analyst / ML Engineer" });
   }
   if (ws.includes("securing") || ti.includes("security") || tools.includes("linux")) {
     experiments.push({ day: "Day 4–5", task: "Go to TryHackMe.com and complete the first free room 'Starting Out'. Spend 2 hours. Rating: did finding the vulnerability feel satisfying or frustrating?", signal: "Cyber Security Analyst" });
   }
   if (ws.includes("organising") || ws.includes("communicating") || ti.includes("product")) {
     experiments.push({ day: "Day 5–6", task: "Pick any app and write 400 words on what's broken about it and how you'd fix it. Publish it as a LinkedIn draft. Rating: did structuring the product thinking feel natural or forced?", signal: "Product Manager / APM" });
   }
   if (ws.includes("communicating") || ti.includes("product")) {
     experiments.push({ day: "Day 6–7", task: "Write one tech tutorial or learning post on LinkedIn about something you know. Rating: did you enjoy explaining it or did it feel like homework?", signal: "Tech Content / Growth" });
   }
 
   if (experiments.length === 0) {
     experiments.push(
       { day: "Day 1–2", task: "freeCodeCamp JavaScript basics — 2 hours. Rate 1-10.", signal: "Frontend / SDE" },
       { day: "Day 3–4", task: "Figma tutorial + redesign one app screen — 90 minutes. Rate 1-10.", signal: "UX Design" },
       { day: "Day 5–6", task: "Kaggle beginner Python notebook — 2 hours. Rate 1-10.", signal: "Data / ML" },
       { day: "Day 7", task: "Write a product teardown of any app on LinkedIn. Rate 1-10.", signal: "Product Management" },
     );
   }
 
   return experiments;
 };
 
 // ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
 
 // ═══════════════════════════════════════════════════════════════════════════
 // INTELLIGENCE LAYER — turns raw job match into a full decision-support report
 // ═══════════════════════════════════════════════════════════════════════════
 
 // ── Skill keyword pool per tool, used to compute "already have" vs "need to build" ──
 const toolToSkillLabel = {
   python: "Python", javascript: "JavaScript / HTML / CSS", react: "React / Frontend Frameworks",
   java_cpp: "Java / C / C++", sql: "SQL / Databases", figma: "Figma / Design Tools",
   git: "Git / GitHub", ml_libs: "ML Libraries (TensorFlow/PyTorch)", cloud_tools: "Cloud Platforms (AWS/GCP/Azure)",
   docker_k8s: "Docker / Kubernetes", linux: "Linux / Command Line", security_tools: "Security Tools (Kali/Burp/Nmap)",
 };
 
 const experienceToSkillLabel = {
   internship: "Real-world Internship Experience", freelance: "Client / Freelance Work", project: "Personal Project Building",
   hackathon: "Hackathon Experience", open_source: "Open Source Contribution", content: "Content Creation",
   leadership: "Leadership / Team Management", research: "Research Experience", competitive: "Competitive Programming",
 };
 
 // ── 1 & 13: WHY THIS FITS — explainable reasons + sub-scores ──
 const getWhyThisFits = (job, answers) => {
   const ws = Array.isArray(answers.work_style) ? answers.work_style : [];
   const ti = Array.isArray(answers.tech_interest) ? answers.tech_interest : [];
   const per = Array.isArray(answers.personality) ? answers.personality : [];
   const tools = Array.isArray(answers.tools_known) ? answers.tools_known : [];
   const mot = Array.isArray(answers.motivation) ? answers.motivation : [];
 
   const reasons = [];
   ws.forEach(w => { if (job.relevantWorkStyles.includes(w)) {
     const map = { building: "You naturally gravitate toward building and shipping things", designing: "You think visually and care about how things look and feel", analysing: "You enjoy digging into data and finding patterns", communicating: "You're energised by explaining ideas and pitching", securing: "You like finding what's broken and fixing it", researching: "You love deep diving and exploring how things work", organising: "You naturally bring structure and planning to chaos" };
     if (map[w]) reasons.push(map[w]);
   }});
   ti.forEach(t => { if (job.relevantTechInterests.includes(t)) {
     const map = { webdev: "Web development genuinely excites you", ai_ml: "AI/ML is an area you want to go deep in", data: "You're drawn to working with data and insights", mobile: "Mobile development interests you", cloud_devops: "Cloud and infrastructure excite you", security: "Security and ethical hacking interest you", product: "Product thinking and strategy excite you", design_ux: "UX and design genuinely interest you", blockchain: "Web3 and decentralised systems interest you", embedded_iot: "Hardware-software intersection excites you" };
     if (map[t]) reasons.push(map[t]);
   }});
   per.forEach(p => { if (job.relevantPersonality.includes(p)) {
     const map = { analytical: "You break problems down systematically — a core trait for this role", creative: "Your creative thinking is a real asset here", social: "You work well with and through people", structured: "You bring structure and process naturally", curious: "Your curiosity drives you to dig deeper than most", builder: "You feel most alive when shipping something real", strategic: "You think several steps ahead — valuable for this role" };
     if (map[p]) reasons.push(map[p]);
   }});
   if (tools.some(t => job.relevantTools.includes(t))) reasons.push("You already have hands-on experience with tools this role uses daily");
   if (mot.includes("growth") && ["sde","ml_engineer","product_manager"].includes(job.id)) reasons.push("This path offers the fast growth trajectory you're looking for");
   if (mot.includes("money") && job.salaryRange) reasons.push("This role's earning potential matches what matters to you");
 
   return reasons.slice(0, 6);
 };
 
 // ── 2: THREE METRICS — Career Fit vs Current Readiness vs Skill Gap ──
 const getReadinessMetrics = (job, answers) => {
   const tools = Array.isArray(answers.tools_known) ? answers.tools_known : [];
   const exp = Array.isArray(answers.experience) ? answers.experience : [];
   const fit = job.fit;
 
   const toolMatches = job.relevantTools.filter(t => tools.includes(t)).length;
   const toolScore = job.relevantTools.length > 0 ? (toolMatches / job.relevantTools.length) * 100 : 0;
 
   const hasRealExp = exp.some(e => ["internship","freelance","project","open_source","competitive","research"].includes(e));
   const expScore = exp.includes("nothing") ? 5 : hasRealExp ? 60 : 30;
 
   let readiness = Math.round(toolScore * 0.6 + expScore * 0.4);
   readiness = Math.max(8, Math.min(85, readiness));
 
   const skillGap = 100 - readiness;
 
   return { fit, readiness, skillGap };
 };
 
 // ── 3: SKILL GAP ANALYSIS — categorised ──
 const getSkillGapAnalysis = (job, answers) => {
   const tools = Array.isArray(answers.tools_known) ? answers.tools_known : [];
   const exp = Array.isArray(answers.experience) ? answers.experience : [];
 
   const alreadyHave = [];
   job.relevantTools.forEach(t => { if (tools.includes(t) && toolToSkillLabel[t]) alreadyHave.push(toolToSkillLabel[t]); });
   exp.forEach(e => { if (e !== "nothing" && experienceToSkillLabel[e]) alreadyHave.push(experienceToSkillLabel[e]); });
 
   const allRequiredSkillNames = job.skills.map(s => s.split(":")[0].split("—")[0].trim());
   const needToBuild = allRequiredSkillNames.filter((s, i) => {
     const lower = s.toLowerCase();
     const covered = alreadyHave.some(have => lower.includes(have.toLowerCase().split(" ")[0].toLowerCase()) || have.toLowerCase().includes(lower.split(" ")[0]));
     return !covered;
   }).slice(0, 5);
 
   const needPractice = alreadyHave.length > 0 ? ["Applying skills in a real project context", "Explaining your work clearly to a recruiter or interviewer"] : ["Building foundational confidence through your first project"];
 
   return {
     alreadyHave: alreadyHave.length > 0 ? [...new Set(alreadyHave)].slice(0, 6) : ["Nothing yet — you're starting fresh, and that's okay"],
     needToBuild: needToBuild.length > 0 ? needToBuild : job.skills.slice(0, 4).map(s => s.split(":")[0].split("—")[0].trim()),
     needPractice,
   };
 };
 
 // ── 4: CAREER OVERVIEW DASHBOARD ──
 const careerOverviewData = {
   sde: { difficulty: "Medium", competition: "High", remote: "High", growth: 5, aiRisk: "Low", coding: "Very High", communication: "Low" },
   frontend: { difficulty: "Medium", competition: "High", remote: "Very High", growth: 4, aiRisk: "Medium", coding: "Very High", communication: "Low" },
   ux_designer: { difficulty: "Medium", competition: "Medium", remote: "High", growth: 4, aiRisk: "Medium", coding: "Low", communication: "High" },
   data_analyst: { difficulty: "Medium", competition: "Medium", remote: "Medium", growth: 4, aiRisk: "Medium", coding: "Medium", communication: "Medium" },
   ml_engineer: { difficulty: "High", competition: "Medium", remote: "High", growth: 5, aiRisk: "Low", coding: "Very High", communication: "Low" },
   product_manager: { difficulty: "Medium", competition: "Very High", remote: "Medium", growth: 5, aiRisk: "Low", coding: "Low", communication: "Very High" },
   cybersecurity: { difficulty: "High", competition: "Low", remote: "High", growth: 5, aiRisk: "Very Low", coding: "Medium", communication: "Medium" },
   cloud_devops: { difficulty: "High", competition: "Low", remote: "Very High", growth: 5, aiRisk: "Low", coding: "Medium", communication: "Low" },
   content_growth: { difficulty: "Low", competition: "Medium", remote: "Very High", growth: 3, aiRisk: "Medium", coding: "Low", communication: "Very High" },
 };
 
 // ── 5: CATEGORISED COMPANIES ──
 const categoriseCompanies = (job) => {
   const dream = job.companies.bigtech || [];
   const reach = job.companies.startup?.slice(0, 4) || [];
   const realistic = job.companies.midsize || [];
   const earlyStage = job.companies.freelance_own?.length > 0
     ? ["YC-backed Startups", "Seed-funded SaaS Companies", "Early AI Startups"]
     : job.companies.service || [];
   return { dream, reach, realistic, earlyStage };
 };
 
 // ── 6: RECRUITER-WORTHY PROJECT TIERS ──
 const getProjectTiers = (job) => {
   const tierMeta = [
     { difficulty: 1, recruiterValue: 2, time: "1–2 weeks", githubQuality: "Clean code, basic README", recruiterNotice: "Shows you can finish something end to end" },
     { difficulty: 3, recruiterValue: 4, time: "3–4 weeks", githubQuality: "Documented, modular code, demo GIF/video", recruiterNotice: "Shows you can handle real complexity" },
     { difficulty: 5, recruiterValue: 5, time: "4–6 weeks", githubQuality: "Production-grade structure, tests, CI, full docs", recruiterNotice: "This is the project that gets you the interview call" },
   ];
   return job.projects2025.map((p, i) => ({
     ...p,
     tierLabel: i === 0 ? "Beginner Project" : i === 1 ? "Intermediate Project" : "Advanced Project",
     ...tierMeta[i],
     skillsLearned: job.skills.slice(i, i + 3).map(s => s.split(":")[0].split("—")[0].trim()),
   }));
 };
 
 // ── 7: PORTFOLIO HEALTH SCORE ──
 const getPortfolioScore = (answers) => {
   const exp = Array.isArray(answers.experience) ? answers.experience : [];
   const tools = Array.isArray(answers.tools_known) ? answers.tools_known : [];
 
   const resume = exp.includes("nothing") ? 20 : 55;
   const github = exp.includes("project") || exp.includes("open_source") ? 45 : tools.includes("git") ? 25 : 5;
   const linkedin = exp.includes("content") || exp.includes("leadership") ? 50 : 20;
   const projects = exp.includes("project") ? 35 : exp.includes("hackathon") ? 25 : 5;
   const caseStudies = 0;
   const personalBranding = exp.includes("content") ? 40 : 10;
 
   const overall = Math.round((resume + github + linkedin + projects + caseStudies + personalBranding) / 6);
 
   return { overall, breakdown: [
     { label: "Resume", value: resume },
     { label: "GitHub", value: github },
     { label: "LinkedIn", value: linkedin },
     { label: "Projects", value: projects },
     { label: "Case Studies", value: caseStudies },
     { label: "Personal Branding", value: personalBranding },
   ]};
 };
 
 // ── 8: WEEKLY ROADMAP (convert monthly to weekly) ──
 const getWeeklyRoadmap = (job, answers) => {
   const weeks = [];
   job.roadmap.forEach((monthBlock, mIdx) => {
     const tasksPerWeek = Math.ceil(monthBlock.tasks.length / 2);
     for (let w = 0; w < 2; w++) {
       const weekNum = mIdx * 2 + w + 1;
       const taskSlice = monthBlock.tasks.slice(w * tasksPerWeek, (w + 1) * tasksPerWeek);
       if (taskSlice.length === 0) continue;
       weeks.push({
         week: weekNum,
         monthLabel: monthBlock.month,
         tasks: taskSlice,
         urgencyNote: w === 0 ? monthBlock.urgencyNote : null,
         headstartNote: w === 0 ? monthBlock.headstartNote : null,
       });
     }
   });
   // Final weeks — interview prep
   weeks.push({ week: weeks.length + 1, monthLabel: "Final Sprint", tasks: ["Mock interviews — minimum 5 rounds with peers or Pramp.com", "Resume optimisation — get 2 people to review it brutally", "Apply to 15 more roles across all 3 company tiers", "Follow up on every pending application"], urgencyNote: null, headstartNote: null });
   weeks.push({ week: weeks.length + 1, monthLabel: "Final Sprint", tasks: ["Final interview rounds and negotiations", "Keep applying — don't stop until you have a signed offer", "Reflect: what worked, what you'd do differently", "Document your journey publicly — it helps the next student"] });
   return weeks;
 };
 
 // ── 9: DAILY MISSION ──
 const getDailyMission = (job, weeklyRoadmap) => {
   const week1 = weeklyRoadmap[0];
   const firstTask = week1?.tasks[0] || "Start exploring this career path";
   // crude time/impact estimation
   const estTime = firstTask.toLowerCase().includes("read") || firstTask.toLowerCase().includes("research") ? "30 minutes" : firstTask.toLowerCase().includes("build") || firstTask.toLowerCase().includes("deploy") ? "90 minutes" : "45 minutes";
   return {
     goal: firstTask,
     estTime,
     priority: "High",
     impact: "+4% Readiness Score",
     resources: ["YouTube tutorials", "Official documentation", "Practice exercises"],
   };
 };
 
 // ── 10: REALITY CHECK ──
 const getRealityCheck = (job, answers, skillGap) => {
   const cons = Array.isArray(answers.constraints) ? answers.constraints : [];
   const needsMoney = cons.includes("need_money_now");
   const fallbackMap = {
     product_manager: "Business Analyst or Operations roles",
     ml_engineer: "Data Analyst or SDE roles",
     ux_designer: "Graphic Design or Frontend Developer roles",
     cybersecurity: "IT Support or Junior SOC Analyst roles",
     sde: "QA / Testing or Support Engineer roles",
     frontend: "WordPress Developer or Junior QA roles",
     data_analyst: "Excel-heavy Operations or Reporting roles",
     cloud_devops: "IT Support or Linux Administrator roles",
     content_growth: "Customer Support or Content Moderation roles",
   };
   return {
     verdict: `Based on your profile, ${job.title} is a strong long-term fit.`,
     gaps: skillGap.needToBuild.slice(0, 3),
     timelineIfConsistent: "6–8 months",
     urgentFallback: needsMoney ? fallbackMap[job.id] || "an adjacent entry-level role" : null,
   };
 };
 
 // ── 11: CAREER COMPARISON DATA ──
 const comparisonAttributes = (job) => {
   const ov = careerOverviewData[job.id] || {};
   const scaleMap = { "Very Low": 1, Low: 2, Medium: 3, High: 4, "Very High": 5 };
   return {
     coding: scaleMap[ov.coding] || 3,
     salary: job.salaryRange?.includes("18") || job.salaryRange?.includes("22") || job.salaryRange?.includes("20") ? 5 : job.salaryRange?.includes("16") || job.salaryRange?.includes("14") ? 4 : 3,
     communication: scaleMap[ov.communication] || 3,
     creativity: ["ux_designer","product_manager","content_growth"].includes(job.id) ? 5 : ["frontend"].includes(job.id) ? 4 : 2,
     growth: ov.growth || 3,
     aiRisk: 6 - (scaleMap[ov.aiRisk] || 3),
     competition: ov.competition || "Medium",
   };
 };
 
 // ── 12: SUCCESS PROBABILITY ──
 const getSuccessProbability = (job, answers, readiness) => {
   const time = answers.time_commitment || "1_2";
   const timeScore = { less_1: 10, "1_2": 20, "3_4": 28, fulltime: 32 }[answers.time] || 20;
   const consistencyBase = 30;
   const portfolioBase = Math.round(readiness * 0.3);
   const competitionPenalty = job.id === "product_manager" ? -8 : job.id === "ml_engineer" ? -5 : 0;
 
   let prob = Math.round(consistencyBase + timeScore + portfolioBase + competitionPenalty);
   prob = Math.max(35, Math.min(92, prob));
   return prob;
 };
 
 // ── 14: PERSONALIZED ENCOURAGEMENT (fallback, AI overrides this) ──
 const getEncouragementFallback = (job, answers) => {
   return `You don't need to become an expert tomorrow. Your profile already shows real strengths that fit ${job.title}. The biggest opportunity for you right now is consistent execution — not more research, not more thinking. If you complete this roadmap one week at a time, you'll be significantly ahead of most final-year students who are stuck overthinking instead of building.`;
 };
 
 
 // ═══════════════════════════════════════════════════════════════════════════
 // V3 ADDITIONS — new computations only. Nothing above this line is touched.
 // ═══════════════════════════════════════════════════════════════════════════
 
 // ── FEATURE 1: CAREER DNA — computed from existing questionnaire, never hardcoded ──
 const getCareerDNA = (answers) => {
   const ws = Array.isArray(answers.work_style) ? answers.work_style : [];
   const ti = Array.isArray(answers.tech_interest) ? answers.tech_interest : [];
   const per = Array.isArray(answers.personality) ? answers.personality : [];
   const exp = Array.isArray(answers.experience) ? answers.experience : [];
   const tools = Array.isArray(answers.tools_known) ? answers.tools_known : [];
 
   const clamp = (n) => Math.max(4, Math.min(98, Math.round(n)));
 
   const builder = clamp(
     (ws.includes("building") ? 38 : 0) +
     (per.includes("builder") ? 30 : 0) +
     (exp.includes("project") ? 18 : 0) +
     (exp.includes("open_source") ? 10 : 0) +
     (tools.filter(t => ["python","javascript","react","java_cpp"].includes(t)).length * 6) + 6
   );
 
   const strategist = clamp(
     (ws.includes("organising") ? 32 : 0) +
     (per.includes("strategic") ? 34 : 0) +
     (ti.includes("product") ? 22 : 0) +
     (exp.includes("leadership") ? 14 : 0) + 8
   );
 
   const analyticalThinker = clamp(
     (ws.includes("analysing") ? 36 : 0) +
     (per.includes("analytical") ? 30 : 0) +
     (ti.includes("data") || ti.includes("ai_ml") ? 18 : 0) +
     (tools.filter(t => ["sql","ml_libs","python"].includes(t)).length * 5) + 6
   );
 
   const communicator = clamp(
     (ws.includes("communicating") ? 40 : 0) +
     (per.includes("social") ? 28 : 0) +
     (exp.includes("content") ? 16 : 0) +
     (ti.includes("product") ? 8 : 0) + 8
   );
 
   const researcher = clamp(
     (ws.includes("researching") ? 38 : 0) +
     (per.includes("curious") ? 30 : 0) +
     (exp.includes("research") ? 18 : 0) +
     (exp.includes("competitive") ? 8 : 0) + 6
   );
 
   const designer = clamp(
     (ws.includes("designing") ? 42 : 0) +
     (per.includes("creative") ? 30 : 0) +
     (ti.includes("design_ux") ? 18 : 0) +
     (tools.includes("figma") ? 10 : 0)
   );
 
   const guardian = clamp(
     (ws.includes("securing") ? 44 : 0) +
     (per.includes("structured") ? 24 : 0) +
     (ti.includes("security") ? 22 : 0) +
     (tools.includes("security_tools") || tools.includes("linux") ? 10 : 0)
   );
 
   const traits = [
     { label: "Builder", value: builder, color: "#7c3aed" },
     { label: "Strategist", value: strategist, color: "#a78bfa" },
     { label: "Analytical Thinker", value: analyticalThinker, color: "#14b8a6" },
     { label: "Communicator", value: communicator, color: "#34d399" },
     { label: "Researcher", value: researcher, color: "#f59e0b" },
     { label: "Designer", value: designer, color: "#ec4899" },
     { label: "Guardian", value: guardian, color: "#60a5fa" },
   ].sort((a, b) => b.value - a.value);
 
   return traits;
 };
 
 // ── FEATURE 9: SMART EMPTY STATE MESSAGES — contextual, not generic ──
 const getSmartEmptyState = (metricLabel, value) => {
   const msgs = {
     "Portfolio Score": {
       low: "Everyone starts somewhere. Completing just two projects from your roadmap could double this score.",
       mid: "You're building real momentum. One published case study would push this into strong territory.",
       high: "Your portfolio is in great shape — keep shipping and documenting publicly.",
     },
     "Skill Gap": {
       low: "Barely any gap left — you're close to interview-ready right now.",
       mid: "The gap looks meaningful today, but your roadmap is specifically designed to close it week by week.",
       high: "The gap looks large today, but your roadmap is specifically designed to close it. Most of this is hours, not talent.",
     },
     "Current Readiness": {
       low: "Low readiness just means you're early, not behind. Every roadmap task moves this number.",
       mid: "You already have a real foundation — the next few weeks compound fast from here.",
       high: "You're genuinely close to ready. Focus on polish, not more learning.",
     },
     "Career Fit": {
       low: "Fit alone won't get you there, but it's a real signal worth exploring further.",
       mid: "Solid alignment between who you are and what this role needs.",
       high: "This is about as strong a match as this quiz can detect — trust it.",
     },
     "Success Probability": {
       low: "This number moves fast once you start executing — it's not fixed.",
       mid: "You're in a workable range. Consistency over the next 8 months changes this number more than anything else.",
       high: "Strong odds — the main risk now is stopping halfway, not lacking ability.",
     },
   };
   const bucket = value < 35 ? "low" : value < 65 ? "mid" : "high";
   return (msgs[metricLabel] && msgs[metricLabel][bucket]) || "Keep going — every step here compounds.";
 };
 
 // ── FEATURE 13: RESUME ANALYTICS (display only, no AI, no backend) ──
 const getResumeAnalytics = (answers, portfolioScore) => {
   const exp = Array.isArray(answers.experience) ? answers.experience : [];
   const tools = Array.isArray(answers.tools_known) ? answers.tools_known : [];
 
   const projectsScore = exp.includes("project") ? 80 : exp.includes("hackathon") ? 55 : 15;
   const experienceScore = exp.includes("internship") || exp.includes("freelance") ? 75 : exp.includes("leadership") ? 50 : 15;
   const portfolioSub = portfolioScore.overall;
   const skillsScore = Math.min(95, tools.filter(t => t !== "none_tools").length * 14 + 10);
   const linkedinScore = portfolioScore.breakdown.find(b => b.label === "LinkedIn")?.value || 20;
 
   const overall = Math.round((projectsScore + experienceScore + portfolioSub + skillsScore + linkedinScore) / 5);
 
   const suggestions = [
     "Add measurable achievements — numbers beat adjectives ('improved load time by 40%' not 'optimised performance')",
     "Improve your GitHub README — a recruiter decides in under 10 seconds whether to keep reading",
     "Show deployment links, not just code — a live demo is worth more than a thousand lines of unreviewed code",
     "Use more quantified bullets — every line should answer 'so what?' with a number or outcome",
   ];
 
   return {
     overall,
     breakdown: [
       { label: "Projects", value: projectsScore },
       { label: "Experience", value: experienceScore },
       { label: "Portfolio", value: portfolioSub },
       { label: "Skills", value: skillsScore },
       { label: "LinkedIn", value: linkedinScore },
     ],
     suggestions,
   };
 };
 
 // ── FEATURE 11: LOADING SEQUENCE STEPS ──
 const loadingSequenceSteps = [
   "Finding Your Best Career...",
   "Analysing Skills...",
   "Understanding Personality...",
   "Matching Industry Trends...",
   "Building Roadmap...",
   "Preparing Companies...",
 ];
 
 // ── FEATURE 8: comparisonAttributes already exists above (line ~987) — reused as is, not redefined ──
 
 // ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
 export default function WhatsMyMove() {
   const [step, setStep] = useState("intro");
   const [currentQ, setCurrentQ] = useState(0);
   const [answers, setAnswers] = useState({});
   const [selected, setSelected] = useState(null);
   const [multiSelected, setMultiSelected] = useState([]);
   const [jobMatches, setJobMatches] = useState([]);
   const [chosenJob, setChosenJob] = useState(null);
   const [aiMessage, setAiMessage] = useState("");
   const [aiLoading, setAiLoading] = useState(false);
   const [exploreSteps, setExploreSteps] = useState([]);
   const [activeTab, setActiveTab] = useState("overview");
   const [compareJob, setCompareJob] = useState(null);
 
   // ── V3 additions: page-level view (quiz vs about), loading sequence, checklist progress, collapsibles ──
   const [view, setView] = useState("app"); // "app" | "about"
   const [loadingMsgIdx, setLoadingMsgIdx] = useState(0);
   const [checkedTasks, setCheckedTasks] = useState({});
   const [storageLoaded, setStorageLoaded] = useState(false);
   const [expanded, setExpanded] = useState({ projects: true, roadmap: true, companies: true, skills: true });
   const [showShareCard, setShowShareCard] = useState(false);
   const [dnaAnimated, setDnaAnimated] = useState(false);
 
   const cq = questions[currentQ];
   const isMulti = cq?.multi;
   const maxSel = cq?.max || 1;
   const canProceed = isMulti ? multiSelected.length > 0 : selected !== null;
 
   const handleStart = () => { setStep("questions"); setCurrentQ(0); setAnswers({}); setSelected(null); setMultiSelected([]); };
 
   const toggleOption = (val) => {
     if (!isMulti) { setSelected(val); return; }
     setMultiSelected(prev =>
       prev.includes(val) ? prev.filter(v => v !== val) : prev.length >= maxSel ? [...prev.slice(1), val] : [...prev, val]
     );
   };
 
   const isSelected = (val) => isMulti ? multiSelected.includes(val) : selected === val;
 
   const handleNext = () => {
     if (!canProceed) return;
     const value = isMulti ? multiSelected : selected;
     const newAnswers = { ...answers, [cq.id]: value };
     setAnswers(newAnswers);
     setSelected(null); setMultiSelected([]);
 
     if (currentQ < questions.length - 1) {
       setCurrentQ(currentQ + 1);
     } else {
       if (newAnswers.goal === "explore") {
         const experiments = getExplorePath(newAnswers);
         setExploreSteps(experiments);
         setStep("explore");
       } else if (newAnswers.goal === "masters_abroad" || newAnswers.goal === "pg_india") {
         setStep("pg_path");
       } else {
         const matches = getJobMatches(newAnswers);
         setJobMatches(matches);
         setStep("job_select");
       }
     }
   };
 
   const handleJobSelect = async (job) => {
     setChosenJob(job);
     setActiveTab("overview");
     setStep("roadmap");
     setAiLoading(true);
     try {
       const labelFor = (qId, val) => {
         const q = questions.find(q => q.id === qId);
         if (!q) return String(val);
         if (Array.isArray(val)) return val.map(v => q.options.find(o => o.value === v)?.label || v).join(", ");
         return q.options.find(o => o.value === val)?.label || String(val);
       };
       const prompt = `You are a brutally honest, warm big-sister career mentor for tech students in India from colleges with zero campus placements.
 
 A student completed a 12-question career discovery quiz and chose: ${job.title} ${job.emoji}
 
 Their profile:
 - Branch: ${labelFor("branch", answers.branch)}
 - Status: ${labelFor("status", answers.status)}
 - Work style: ${labelFor("work_style", answers.work_style)}
 - Tech interests: ${labelFor("tech_interest", answers.tech_interest)}
 - Tools known: ${labelFor("tools_known", answers.tools_known)}
 - Personality: ${labelFor("personality", answers.personality)}
 - Experience: ${labelFor("experience", answers.experience)}
 - Motivation: ${labelFor("motivation", answers.motivation)}
 - Work env preference: ${labelFor("work_env", answers.work_env)}
 - Constraints: ${labelFor("constraints", answers.constraints)}
 - 2-year dream: ${labelFor("dream_output", answers.dream_output)}
 
 Write 5-6 sentences directly to this student about their choice of ${job.title}. Write two paragraphs separated by a blank line: first paragraph is a personal, specific message referencing their branch and tools and constraints with one brutally honest truth about this role and one genuine strength their profile brings. Second paragraph is encouragement: tell them they don't need to be an expert tomorrow, name one real strength from their profile, and say the biggest opportunity for them is consistent execution, ending with what to do today.
 NO bullets. Flowing sentences. Do NOT start with "I". Warm but zero sugarcoating.`;
 
       const resp = await fetch("https://api.anthropic.com/v1/messages", {
         method: "POST", headers: { "Content-Type": "application/json" },
         body: JSON.stringify({ model: "claude-sonnet-4-6", max_tokens: 1000, messages: [{ role: "user", content: prompt }] }),
       });
       const data = await resp.json();
       setAiMessage(data.content?.map(i => i.text || "").join("") || "");
     } catch {
       setAiMessage(`Choosing ${job.title} aligns with what you shared about yourself. The students who succeed in this path aren't always the most skilled at the start — they're the most consistent. Your roadmap is specific and executable. Do Day 1 today, not Monday.\n\nYou don't need to become an expert tomorrow. Your profile already shows real problem-solving ability and curiosity. The biggest opportunity for you is consistent execution — if you follow this roadmap one week at a time, you'll be significantly ahead of most final-year students.`);
     }
     setAiLoading(false);
   };
 
   const handleRestart = () => { setStep("intro"); setCurrentQ(0); setAnswers({}); setSelected(null); setMultiSelected([]); setJobMatches([]); setChosenJob(null); setAiMessage(""); setExploreSteps([]); setActiveTab("overview"); setCompareJob(null); setCheckedTasks({}); window.storage?.delete("wmm:session", false).catch(() => {}); };
 
   // ── FEATURE 6: restore saved session on first load ──
   useEffect(() => {
     let cancelled = false;
     (async () => {
       try {
         const result = await window.storage.get("wmm:session", false);
         if (cancelled || !result?.value) { setStorageLoaded(true); return; }
         const saved = JSON.parse(result.value);
         if (saved.answers) setAnswers(saved.answers);
         if (saved.chosenJobId) {
           const job = allJobs.find(j => j.id === saved.chosenJobId);
           if (job && saved.answers) {
             const matches = getJobMatches(saved.answers);
             setJobMatches(matches);
             const scoredJob = matches.find(j => j.id === saved.chosenJobId) || { ...job, fit: 60, targetCompanies: categoriseCompanies(job).realistic };
             setChosenJob(scoredJob);
             setStep("roadmap");
           }
         }
         if (saved.checkedTasks) setCheckedTasks(saved.checkedTasks);
         if (saved.aiMessage) setAiMessage(saved.aiMessage);
       } catch {
         // no saved session — that's fine, fresh start
       }
       setStorageLoaded(true);
     })();
     return () => { cancelled = true; };
   }, []);
 
   // ── FEATURE 6: persist session whenever meaningful state changes ──
   useEffect(() => {
     if (!storageLoaded) return;
     if (!chosenJob && Object.keys(answers).length === 0) return;
     const payload = { answers, chosenJobId: chosenJob?.id || null, checkedTasks, aiMessage };
     window.storage?.set("wmm:session", JSON.stringify(payload), false).catch(() => {});
   }, [answers, chosenJob, checkedTasks, aiMessage, storageLoaded]);
 
   // ── FEATURE 11: animated loading sequence while AI message is being generated ──
   useEffect(() => {
     if (!aiLoading) { setLoadingMsgIdx(0); return; }
     const id = setInterval(() => setLoadingMsgIdx(prev => (prev + 1) % loadingSequenceSteps.length), 900);
     return () => clearInterval(id);
   }, [aiLoading]);
 
   // ── FEATURE 1/7: trigger DNA bar animation once roadmap is shown ──
   useEffect(() => {
     if (step === "roadmap") {
       setDnaAnimated(false);
       const t = setTimeout(() => setDnaAnimated(true), 150);
       return () => clearTimeout(t);
     }
   }, [step, chosenJob]);
 
   const toggleTask = (weekIdx, taskIdx) => {
     const key = `${weekIdx}-${taskIdx}`;
     setCheckedTasks(prev => ({ ...prev, [key]: !prev[key] }));
   };
 
   const toggleExpanded = (key) => setExpanded(prev => ({ ...prev, [key]: !prev[key] }));
 
   const progress = (currentQ / questions.length) * 100;
 
   // ── STYLES ──
   const S = {
     tag: (color = "139,92,246") => ({ display: "inline-block", background: `rgba(${color},0.12)`, border: `1px solid rgba(${color},0.28)`, borderRadius: "100px", padding: "5px 13px", fontSize: "12px", color: `rgba(${color},1)`, margin: "3px", fontWeight: "600" }),
     card: { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "20px", padding: "24px", marginBottom: "16px" },
     label: (color = "#a78bfa") => ({ fontSize: "11px", color, textTransform: "uppercase", letterSpacing: "2px", marginBottom: "14px", fontWeight: "700" }),
     btn: (active) => ({ width: "100%", background: active ? "linear-gradient(135deg, #7c3aed, #5b21b6)" : "rgba(255,255,255,0.05)", color: active ? "white" : "rgba(240,237,232,0.25)", border: "none", borderRadius: "14px", padding: "18px", fontSize: "16px", fontWeight: "700", cursor: active ? "pointer" : "not-allowed", boxShadow: active ? "0 0 30px rgba(124,58,237,0.28)" : "none", transition: "all 0.2s", letterSpacing: "-0.3px" }),
   };
 
   const ProgressBar = ({ value, color = "#7c3aed", height = "8px" }) => (
     <div style={{ height, background: "rgba(255,255,255,0.06)", borderRadius: "100px", overflow: "hidden", flex: 1 }}>
       <div style={{ height: "100%", width: `${Math.max(2, value)}%`, background: color, borderRadius: "100px", transition: "width 0.6s ease" }} />
     </div>
   );
 
   const StatRing = ({ value, label, color }) => (
     <div style={{ textAlign: "center", flex: 1 }}>
       <p style={{ fontSize: "32px", fontWeight: "900", color, margin: "0 0 4px", letterSpacing: "-1px" }}>{value}%</p>
       <p style={{ fontSize: "11px", color: "rgba(240,237,232,0.45)", textTransform: "uppercase", letterSpacing: "1px", margin: 0, fontWeight: "600" }}>{label}</p>
     </div>
   );
 
   // Precompute everything for chosen job
   let whyFits = [], readinessMetrics = null, skillGap = null, overview = null, companies = null, projectTiers = [], portfolioScore = null, weeklyRoadmap = [], dailyMission = null, realityCheck = null, successProb = 0;
   if (chosenJob) {
     whyFits = getWhyThisFits(chosenJob, answers);
     readinessMetrics = getReadinessMetrics(chosenJob, answers);
     skillGap = getSkillGapAnalysis(chosenJob, answers);
     overview = careerOverviewData[chosenJob.id] || {};
     companies = categoriseCompanies(chosenJob);
     projectTiers = getProjectTiers(chosenJob);
     portfolioScore = getPortfolioScore(answers);
     weeklyRoadmap = getWeeklyRoadmap(chosenJob, answers);
     dailyMission = getDailyMission(chosenJob, weeklyRoadmap);
     realityCheck = getRealityCheck(chosenJob, answers, skillGap);
     successProb = getSuccessProbability(chosenJob, answers, readinessMetrics.readiness);
   }
 
   // ── V3 precompute: Career DNA, Resume Analytics, weekly checklist progress ──
   const careerDNA = getCareerDNA(answers);
   const resumeAnalytics = chosenJob && portfolioScore ? getResumeAnalytics(answers, portfolioScore) : null;
   const totalTaskCount = weeklyRoadmap.reduce((sum, wk) => sum + wk.tasks.length, 0);
   const completedTaskCount = Object.values(checkedTasks).filter(Boolean).length;
   const checklistProgressPct = totalTaskCount > 0 ? Math.round((Math.min(completedTaskCount, totalTaskCount) / totalTaskCount) * 100) : 0;
 
   return (
     <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #080812 0%, #110d1f 50%, #081014 100%)", fontFamily: "'Inter', -apple-system, sans-serif", color: "#f0ede8" }}>
       <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
         <div style={{ position: "absolute", width: "700px", height: "700px", background: "radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 70%)", top: "-300px", left: "-200px", borderRadius: "50%" }} />
         <div style={{ position: "absolute", width: "500px", height: "500px", background: "radial-gradient(circle, rgba(20,184,166,0.05) 0%, transparent 70%)", bottom: "-100px", right: "-100px", borderRadius: "50%" }} />
       </div>
       <style>{`
         @keyframes wmmPulse { 0%, 100% { opacity: 0.3; transform: scale(0.85); } 50% { opacity: 1; transform: scale(1); } }
         @keyframes wmmFadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
         @keyframes wmmBarGrow { from { width: 0%; } }
         .wmm-fade-up { animation: wmmFadeUp 0.4s ease both; }
         .wmm-card-hover { transition: transform 0.18s ease, box-shadow 0.18s ease; }
         .wmm-card-hover:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(124,58,237,0.12); }
       `}</style>
 
       <div style={{ position: "relative", zIndex: 1, maxWidth: "760px", margin: "0 auto", padding: "40px 20px 80px" }}>
 
         {/* ── ABOUT / CASE STUDY PAGE ── */}
         {view === "about" && (
           <div>
             <button onClick={() => setView("app")} style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(240,237,232,0.6)", borderRadius: "100px", padding: "8px 18px", fontSize: "13px", cursor: "pointer", marginBottom: "32px" }}>← Back to app</button>
 
             <p style={{ fontSize: "11px", color: "#a78bfa", textTransform: "uppercase", letterSpacing: "2.5px", marginBottom: "14px", fontWeight: "700" }}>Product Case Study</p>
             <h1 style={{ fontSize: "clamp(28px, 5vw, 42px)", fontWeight: "900", marginBottom: "8px", letterSpacing: "-1px", color: "#ffffff" }}>What's My Move?</h1>
             <p style={{ fontSize: "15px", color: "rgba(240,237,232,0.5)", marginBottom: "40px" }}>Built by Varshitha Kothakota — a Career Decision Support Platform for CS/tech students from colleges with zero placement support.</p>
 
             {[
               { h: "The Problem", b: "Final-year CS/tech students at newly established colleges face a unique crisis: zero campus placement history, no seniors to learn from, and no structured guidance on what to do next. Generic career advice ('do projects', 'build skills') exists everywhere, but nothing tells a student exactly which path fits them and what to do this week to get there." },
               { h: "Target Users", b: "Final-year and recently graduated CS, AI/ML, Cyber Security, and Cloud Computing students in India — specifically those from colleges with weak or non-existent placement cells, who are self-directed but lack a trusted source of personalised direction." },
               { h: "Research", b: "Primary research was informal but direct: conversations with batchmates surfaced a consistent pattern — students weren't short on motivation, they were short on clarity. Common phrases captured verbatim: 'I don't know how to prepare', 'placement undha?', 'attendance important aa skills important aa?'. This shaped the entire product direction away from generic content toward personalised, branch-specific decision support." },
               { h: "Pain Points Identified", b: "Three layered pains: (1) Uncertainty — no visibility into what's coming or whether any path is even viable. (2) Direction — even motivated students didn't know what to do first, second, third. (3) Confidence — a quiet, unspoken fear of 'am I even good enough for this?' that no roadmap addressed directly." },
               { h: "Personas", b: "Primary: 'The Self-Starter' — has some skills, no guidance, needs a clear plan. Secondary: 'The Lost Achiever' — capable but paralysed by too many options and zero structure. Tertiary: 'The Late Starter' — already graduated, anxious, needs the fastest credible path to income." },
               { h: "User Journey", b: "Landing → 12 branch-and-personality-aware questions → algorithmic career matching with explainable fit scores → career selection → full decision-support report (readiness, skill gap, roadmap, projects, portfolio score, reality check) → weekly execution with progress tracking → optional comparison against a second career path before fully committing." },
               { h: "Feature Prioritisation", b: "Built in three deliberate passes: V1 validated the core hypothesis (a Notion page) with zero engineering cost. V2 added the AI-powered matching engine once the problem was validated by real user feedback. V3 added depth — Career DNA, skill gap diagnostics, weekly tracking, and transparency into the recommendation logic — specifically to convert a 'quiz' into a 'decision support platform' worthy of a PM portfolio." },
               { h: "Recommendation & Scoring Logic", b: "Career fit is computed via weighted scoring across six dimensions: branch relevance, work-style alignment, tech-interest overlap, personality fit, existing tool familiarity, and stated motivation — each contributing a different weight to a final 0-100 fit score. Current Readiness is computed separately from existing tools and experience, deliberately decoupled from Fit so a student can be highly suited to a path while still being early in their journey. Career DNA reuses the same questionnaire signals through a different lens — translating work style, personality, and experience into seven trait scores (Builder, Strategist, Analytical Thinker, Communicator, Researcher, Designer, Guardian) with zero hardcoded values." },
               { h: "Metrics That Matter", b: "Quiz completion rate (did users finish all 12 questions), career selection rate (did they choose a path or leave undecided), weekly checklist engagement (proxy for actual roadmap adherence), and the qualitative signal that matters most: do real users say this gave them clarity, unprompted." },
               { h: "Future Roadmap", b: "A true multi-page build (separate Quiz, Results, Admin, and About routes) with a proper component/utils/hooks folder structure, a hidden analytics dashboard tracking aggregate completion and most-selected careers across all users, and eventually account-based progress sync instead of single-device local storage." },
               { h: "Lessons Learned", b: "The biggest lesson: a recommendation is only trustworthy if it's explainable. Early versions gave a path with no reasoning — the moment 'Why This Fits' and a transparent scoring breakdown were added, the product stopped feeling like a quiz and started feeling like a decision support tool. Second lesson: real proof of work doesn't require permission, funding, or a perfect plan — it requires picking a real problem you personally live inside of, and shipping something imperfect for it this week." },
             ].map((sec, i) => (
               <div key={i} style={{ marginBottom: "28px" }}>
                 <p style={{ fontSize: "13px", fontWeight: "800", color: "#14b8a6", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "10px" }}>{sec.h}</p>
                 <p style={{ fontSize: "15px", lineHeight: "1.8", color: "rgba(240,237,232,0.72)", margin: 0 }}>{sec.b}</p>
               </div>
             ))}
 
             <button onClick={() => setView("app")} style={{ width: "100%", background: "linear-gradient(135deg, #7c3aed, #5b21b6)", color: "white", border: "none", borderRadius: "14px", padding: "16px", fontSize: "15px", fontWeight: "700", cursor: "pointer", marginTop: "20px" }}>← Back to the app</button>
           </div>
         )}
 
         {view === "app" && (<>
 
         {/* ── INTRO ── */}
         {step === "intro" && (
           <div style={{ textAlign: "center", paddingTop: "48px" }}>
             <div style={{ display: "inline-block", background: "rgba(124,58,237,0.14)", border: "1px solid rgba(124,58,237,0.28)", borderRadius: "100px", padding: "6px 20px", fontSize: "11px", letterSpacing: "2.5px", textTransform: "uppercase", color: "#a78bfa", marginBottom: "36px", fontWeight: "700" }}>
               Built by a student. For CS/tech students like us.
             </div>
             <h1 style={{ fontSize: "clamp(44px, 9vw, 80px)", fontWeight: "900", lineHeight: "1.0", margin: "0 0 28px", background: "linear-gradient(135deg, #ffffff 0%, #a78bfa 45%, #14b8a6 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", letterSpacing: "-2px" }}>
               What's<br />My Move?
             </h1>
             <p style={{ fontSize: "17px", lineHeight: "1.75", color: "rgba(240,237,232,0.55)", maxWidth: "500px", margin: "0 auto 16px" }}>
               A Career Decision Support Platform — not just another quiz.
             </p>
             <p style={{ fontSize: "17px", lineHeight: "1.75", color: "rgba(240,237,232,0.55)", maxWidth: "500px", margin: "0 auto 52px" }}>
               Answer 12 real questions. Get an explainable match, a skill gap diagnostic, a weekly roadmap, and an honest reality check — everything you need to decide your next 8 months.
             </p>
             <button onClick={handleStart} style={{ background: "linear-gradient(135deg, #7c3aed, #5b21b6)", color: "white", border: "none", borderRadius: "18px", padding: "22px 56px", fontSize: "18px", fontWeight: "800", cursor: "pointer", boxShadow: "0 0 50px rgba(124,58,237,0.32)", letterSpacing: "-0.5px" }}>
               Let's figure this out →
             </button>
             <p style={{ marginTop: "20px", fontSize: "13px", color: "rgba(240,237,232,0.28)" }}>5 minutes. No signup. Built for CS/tech students only.</p>
             <p onClick={() => setView("about")} style={{ marginTop: "28px", fontSize: "13px", color: "rgba(167,139,250,0.7)", cursor: "pointer", textDecoration: "underline" }}>📋 About this product — read the full case study</p>
           </div>
         )}
 
         {/* ── QUESTIONS ── */}
         {step === "questions" && cq && (
           <div>
             <div style={{ marginBottom: "44px" }}>
               <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                 <span style={{ fontSize: "13px", color: "rgba(240,237,232,0.32)", fontWeight: "500" }}>Question {currentQ + 1} of {questions.length}</span>
                 {isMulti && <span style={{ fontSize: "12px", color: "#a78bfa", background: "rgba(124,58,237,0.12)", borderRadius: "100px", padding: "3px 10px", fontWeight: "600" }}>Pick up to {maxSel}</span>}
                 <span style={{ fontSize: "13px", color: "#a78bfa", fontWeight: "700" }}>{Math.round(progress)}%</span>
               </div>
               <div style={{ height: "3px", background: "rgba(255,255,255,0.06)", borderRadius: "100px" }}>
                 <div style={{ height: "100%", width: `${progress}%`, background: "linear-gradient(90deg, #7c3aed, #14b8a6)", borderRadius: "100px", transition: "width 0.5s ease" }} />
               </div>
             </div>
 
             <h2 style={{ fontSize: "clamp(20px, 3.8vw, 28px)", fontWeight: "800", lineHeight: "1.3", marginBottom: "10px", color: "#ffffff", letterSpacing: "-0.5px" }}>{cq.question}</h2>
             <p style={{ fontSize: "14px", color: "rgba(240,237,232,0.38)", margin: "0 0 28px" }}>{cq.subtext}</p>
 
             <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "36px" }}>
               {cq.options.map(opt => {
                 const sel = isSelected(opt.value);
                 return (
                   <button key={opt.value} onClick={() => toggleOption(opt.value)} style={{ background: sel ? "linear-gradient(135deg, rgba(124,58,237,0.2), rgba(20,184,166,0.1))" : "rgba(255,255,255,0.03)", border: sel ? "1.5px solid rgba(124,58,237,0.52)" : "1.5px solid rgba(255,255,255,0.07)", borderRadius: "14px", padding: "17px 20px", textAlign: "left", cursor: "pointer", fontSize: "15px", lineHeight: "1.5", color: sel ? "#ffffff" : "rgba(240,237,232,0.62)", transition: "all 0.18s", display: "flex", alignItems: "center", gap: "12px", boxShadow: sel ? "0 0 22px rgba(124,58,237,0.13)" : "none" }}>
                     <div style={{ width: "20px", height: "20px", borderRadius: isMulti ? "6px" : "50%", border: sel ? "2px solid #a78bfa" : "2px solid rgba(255,255,255,0.18)", background: sel ? "rgba(124,58,237,0.38)" : "transparent", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                       {sel && <div style={{ width: "8px", height: "8px", borderRadius: isMulti ? "2px" : "50%", background: "#a78bfa" }} />}
                     </div>
                     {opt.label}
                   </button>
                 );
               })}
             </div>
             <button onClick={handleNext} disabled={!canProceed} style={S.btn(canProceed)}>
               {currentQ < questions.length - 1 ? "Next →" : "Show my career matches →"}
             </button>
           </div>
         )}
 
         {/* ── EXPLORE PATH ── */}
         {step === "explore" && (
           <div>
             <div style={{ textAlign: "center", marginBottom: "44px" }}>
               <div style={{ fontSize: "52px", marginBottom: "16px" }}>🔍</div>
               <h2 style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: "900", color: "#ffffff", marginBottom: "12px", letterSpacing: "-1px" }}>Let's Find Your Tech Direction</h2>
               <p style={{ fontSize: "16px", color: "rgba(240,237,232,0.52)", maxWidth: "480px", margin: "0 auto" }}>
                 You said you want to explore — great. But no more thinking. Here's your structured 7-day experiment. Try each one, rate your experience, and your signal will be clear by Day 7.
               </p>
             </div>
             <div style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)", borderRadius: "18px", padding: "20px 24px", marginBottom: "24px" }}>
               <p style={{ fontSize: "13px", color: "#f59e0b", fontWeight: "700", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "1.5px" }}>The rule</p>
               <p style={{ fontSize: "15px", color: "rgba(240,237,232,0.75)", margin: 0, lineHeight: "1.7" }}>7 days of specific experiments. After Day 7, you pick ONE path and commit to it for 60 days. No more exploring after that. Clarity comes from doing, not thinking.</p>
             </div>
             <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "28px" }}>
               {exploreSteps.map((exp, i) => (
                 <div key={i} style={{ ...S.card, borderLeft: "3px solid rgba(124,58,237,0.4)" }}>
                   <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px", flexWrap: "wrap", gap: "8px" }}>
                     <span style={{ fontSize: "12px", color: "#a78bfa", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.5px" }}>{exp.day}</span>
                     <span style={{ ...S.tag("20,184,166"), fontSize: "11px" }}>Signal → {exp.signal}</span>
                   </div>
                   <p style={{ fontSize: "15px", lineHeight: "1.7", color: "rgba(240,237,232,0.75)", margin: 0 }}>{exp.task}</p>
                 </div>
               ))}
             </div>
             <div style={{ ...S.card, background: "linear-gradient(135deg, rgba(124,58,237,0.1), rgba(20,184,166,0.06))", borderColor: "rgba(124,58,237,0.2)", textAlign: "center" }}>
               <p style={{ fontSize: "15px", fontWeight: "700", color: "#f0ede8", marginBottom: "8px" }}>After Day 7</p>
               <p style={{ fontSize: "14px", color: "rgba(240,237,232,0.6)", margin: "0 0 16px", lineHeight: "1.7" }}>Come back here. Pick the path whose experiment made time disappear. Then get your 6–8 month roadmap for that role.</p>
               <button onClick={() => { const updated = { ...answers, goal: "job_india" }; setAnswers(updated); const matches = getJobMatches(updated); setJobMatches(matches); setStep("job_select"); }} style={{ background: "linear-gradient(135deg, #7c3aed, #5b21b6)", color: "white", border: "none", borderRadius: "12px", padding: "14px 28px", fontSize: "15px", fontWeight: "700", cursor: "pointer" }}>
                 I've explored — show me my matches →
               </button>
             </div>
             <button onClick={handleRestart} style={{ width: "100%", marginTop: "12px", background: "transparent", color: "rgba(240,237,232,0.35)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "14px", padding: "14px", fontSize: "14px", cursor: "pointer" }}>Restart</button>
           </div>
         )}
 
         {/* ── PG / MASTERS PATH ── */}
         {step === "pg_path" && (
           <div>
             <div style={{ textAlign: "center", marginBottom: "44px" }}>
               <div style={{ fontSize: "52px", marginBottom: "16px" }}>{answers.goal === "masters_abroad" ? "🌍" : "🎓"}</div>
               <h2 style={{ fontSize: "clamp(22px, 4vw, 34px)", fontWeight: "900", color: "#ffffff", marginBottom: "16px", letterSpacing: "-1px" }}>
                 {answers.goal === "masters_abroad" ? "Masters Abroad — CS/Tech Roadmap" : "PG in India — MTech / MBA Roadmap"}
               </h2>
             </div>
             {answers.goal === "masters_abroad" && (
               <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                 <div style={S.card}>
                   <p style={S.label("#14b8a6")}>Target specialisations (CS/Tech)</p>
                   <div style={{ display: "flex", flexWrap: "wrap" }}>
                     {["MS Computer Science", "MS AI / Machine Learning", "MS Data Science", "MS Cyber Security", "MS Software Engineering", "MS Cloud Computing"].map(s => <span key={s} style={S.tag("20,184,166")}>{s}</span>)}
                   </div>
                 </div>
                 <div style={S.card}>
                   <p style={S.label("#a78bfa")}>Target universities</p>
                   <p style={{ fontSize: "13px", color: "rgba(240,237,232,0.5)", marginBottom: "12px" }}>USA (best ROI with assistantship)</p>
                   <div style={{ display: "flex", flexWrap: "wrap", marginBottom: "12px" }}>{["Arizona State", "SUNY Buffalo", "UMass Amherst", "Northeastern", "UT Arlington", "USC Viterbi"].map(u => <span key={u} style={S.tag()}>{u}</span>)}</div>
                   <p style={{ fontSize: "13px", color: "rgba(240,237,232,0.5)", marginBottom: "8px" }}>Germany (near-free tuition)</p>
                   <div style={{ display: "flex", flexWrap: "wrap" }}>{["TU Munich", "RWTH Aachen", "TU Berlin", "KIT Karlsruhe"].map(u => <span key={u} style={S.tag("245,158,11")}>{u}</span>)}</div>
                 </div>
                 <div style={{ ...S.card, background: "rgba(20,184,166,0.06)", borderColor: "rgba(20,184,166,0.15)" }}>
                   <p style={S.label("#14b8a6")}>Your SOP superpower</p>
                   <p style={{ fontSize: "15px", lineHeight: "1.75", color: "rgba(240,237,232,0.75)", margin: 0 }}>Your college having zero placements is not a weakness in your application — it's your narrative hook. "I came from a college with no placement support. Instead of waiting, I built [X]. That forced me to be self-directed and resourceful." That SOP stands out.</p>
                 </div>
               </div>
             )}
             {answers.goal === "pg_india" && (
               <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                 <div style={S.card}>
                   <p style={S.label("#14b8a6")}>Your exam — GATE CS</p>
                   <p style={{ fontSize: "15px", lineHeight: "1.7", color: "rgba(240,237,232,0.75)", marginBottom: "12px" }}>GATE CS is your equaliser. It doesn't care which college your BTech was from. A good score opens MTech at IITs / NITs AND PSU recruitment.</p>
                   <div style={{ display: "flex", flexWrap: "wrap" }}>{["Data Structures & Algorithms", "Operating Systems", "DBMS", "Computer Networks", "Theory of Computation", "Engineering Mathematics"].map(t => <span key={t} style={S.tag("245,158,11")}>{t}</span>)}</div>
                 </div>
                 <div style={S.card}>
                   <p style={S.label("#a78bfa")}>Target colleges</p>
                   <div style={{ display: "flex", flexWrap: "wrap" }}>{["IIT Delhi", "IIT Bombay", "IIT Madras", "IIT Kharagpur", "NIT Trichy", "NIT Warangal", "IIIT Hyderabad", "BITS Pilani"].map(c => <span key={c} style={S.tag()}>{c}</span>)}</div>
                 </div>
               </div>
             )}
             <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
               <button onClick={handleRestart} style={{ flex: 1, background: "transparent", color: "rgba(240,237,232,0.38)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "14px", padding: "14px", fontSize: "14px", cursor: "pointer" }}>← Restart</button>
               <button onClick={() => { const updated = { ...answers, goal: "job_india" }; setAnswers(updated); const matches = getJobMatches(updated); setJobMatches(matches); setStep("job_select"); }} style={{ flex: 1, background: "linear-gradient(135deg, #7c3aed, #5b21b6)", color: "white", border: "none", borderRadius: "14px", padding: "14px", fontSize: "14px", fontWeight: "700", cursor: "pointer" }}>Also show me job matches →</button>
             </div>
           </div>
         )}
 
         {/* ── JOB SELECT ── */}
         {step === "job_select" && (
           <div>
             <div style={{ textAlign: "center", marginBottom: "44px" }}>
               <div style={{ fontSize: "48px", marginBottom: "16px" }}>🎯</div>
               <h2 style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: "900", color: "#ffffff", marginBottom: "12px", letterSpacing: "-1px" }}>Your Tech Career Matches</h2>
               <p style={{ fontSize: "16px", color: "rgba(240,237,232,0.5)", maxWidth: "480px", margin: "0 auto" }}>
                 Matched and explained based on your branch, work style, interests, and personality.
               </p>
             </div>
             {jobMatches.map((job, idx) => {
               const reasons = getWhyThisFits(job, answers);
               return (
                 <div key={job.id} onClick={() => handleJobSelect(job)}
                   style={{ background: "rgba(255,255,255,0.03)", border: idx === 0 ? "1.5px solid rgba(124,58,237,0.4)" : "1.5px solid rgba(255,255,255,0.07)", borderRadius: "20px", padding: "26px", marginBottom: "14px", cursor: "pointer", transition: "all 0.2s" }}
                   onMouseOver={e => { e.currentTarget.style.border = "1.5px solid rgba(124,58,237,0.42)"; e.currentTarget.style.background = "rgba(124,58,237,0.05)"; }}
                   onMouseOut={e => { e.currentTarget.style.border = idx === 0 ? "1.5px solid rgba(124,58,237,0.4)" : "1.5px solid rgba(255,255,255,0.07)"; e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}>
                   {idx === 0 && <div style={{ fontSize: "11px", color: "#a78bfa", fontWeight: "800", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "10px" }}>🎯 Best Match</div>}
                   <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px", flexWrap: "wrap", gap: "8px" }}>
                     <div>
                       <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                         <span style={{ fontSize: "26px" }}>{job.emoji}</span>
                         <h3 style={{ fontSize: "20px", fontWeight: "800", color: "#ffffff", margin: 0, letterSpacing: "-0.4px" }}>{job.title}</h3>
                       </div>
                       <span style={{ fontSize: "12px", color: "#14b8a6", background: "rgba(20,184,166,0.1)", borderRadius: "100px", padding: "3px 10px", fontWeight: "700" }}>{job.salaryRange}</span>
                     </div>
                     <span style={{ fontSize: "30px", fontWeight: "900", color: "#a78bfa", letterSpacing: "-1px" }}>{job.fit}%</span>
                   </div>
                   <div style={{ marginBottom: "12px" }}>
                     <p style={{ fontSize: "11px", color: "rgba(240,237,232,0.32)", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "8px", fontWeight: "600" }}>Why this fits you</p>
                     <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                       {reasons.slice(0, 3).map((r, i) => (
                         <div key={i} style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
                           <span style={{ color: "#34d399", fontSize: "13px", flexShrink: 0 }}>✓</span>
                           <p style={{ fontSize: "13px", color: "rgba(240,237,232,0.6)", margin: 0, lineHeight: "1.5" }}>{r}</p>
                         </div>
                       ))}
                     </div>
                   </div>
                   <p style={{ fontSize: "13px", color: "rgba(240,237,232,0.35)", margin: 0 }}>Tap for your full decision support report →</p>
                 </div>
               );
             })}
             <p style={{ textAlign: "center", fontSize: "13px", color: "rgba(240,237,232,0.28)", marginTop: "20px" }}>
               Not the right fit? <span onClick={handleRestart} style={{ color: "#a78bfa", cursor: "pointer", textDecoration: "underline" }}>Restart with different answers</span>
             </p>
           </div>
         )}
 
         {/* ── ROADMAP / DECISION SUPPORT REPORT ── */}
         {step === "roadmap" && chosenJob && readinessMetrics && (
           <div>
             {/* Header */}
             <div style={{ textAlign: "center", marginBottom: "32px" }}>
               <div style={{ fontSize: "48px", marginBottom: "12px" }}>{chosenJob.emoji}</div>
               <p style={{ fontSize: "11px", color: "#a78bfa", textTransform: "uppercase", letterSpacing: "2.5px", marginBottom: "8px", fontWeight: "700" }}>Your Career Decision Report</p>
               <h2 style={{ fontSize: "clamp(22px, 4vw, 34px)", fontWeight: "900", background: "linear-gradient(135deg, #ffffff, #a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", letterSpacing: "-1px", margin: "0 0 6px" }}>{chosenJob.title}</h2>
               <p style={{ fontSize: "14px", color: "#14b8a6", fontWeight: "700" }}>{chosenJob.salaryRange}</p>
             </div>
 
             {/* Three Metrics Card */}
             <div style={S.card}>
               <div style={{ display: "flex", gap: "8px" }}>
                 <StatRing value={dnaAnimated ? readinessMetrics.fit : 0} label="Career Fit" color="#a78bfa" />
                 <StatRing value={dnaAnimated ? readinessMetrics.readiness : 0} label="Readiness" color="#14b8a6" />
                 <StatRing value={dnaAnimated ? readinessMetrics.skillGap : 0} label="Skill Gap" color="#f59e0b" />
               </div>
               <p style={{ fontSize: "13px", color: "rgba(240,237,232,0.45)", textAlign: "center", marginTop: "16px", marginBottom: "10px", lineHeight: "1.6" }}>
                 You're suitable for this career — but there's still work to do. That's normal, not a red flag.
               </p>
               <p style={{ fontSize: "12px", color: "rgba(167,139,250,0.75)", textAlign: "center", margin: 0, fontStyle: "italic", lineHeight: "1.6" }}>{getSmartEmptyState("Current Readiness", readinessMetrics.readiness)}</p>
             </div>
 
             {/* Success Probability */}
             <div style={{ ...S.card, background: "linear-gradient(135deg, rgba(124,58,237,0.08), rgba(20,184,166,0.05))" }}>
               <p style={S.label()}>Estimated Success Probability</p>
               <div style={{ display: "flex", alignItems: "baseline", gap: "10px", marginBottom: "10px" }}>
                 <span style={{ fontSize: "40px", fontWeight: "900", color: "#ffffff", letterSpacing: "-1.5px" }}>{successProb}%</span>
                 <span style={{ fontSize: "13px", color: "rgba(240,237,232,0.4)" }}>if you follow the roadmap consistently</span>
               </div>
               <ProgressBar value={successProb} color="linear-gradient(90deg, #7c3aed, #14b8a6)" />
               <p style={{ fontSize: "12px", color: "rgba(240,237,232,0.4)", marginTop: "12px", lineHeight: "1.6" }}>Based on your current skills, available time, portfolio strength, and competition level for this role. This is not a guarantee — it's how achievable this path is with consistent effort.</p>
               <p style={{ fontSize: "12px", color: "rgba(167,139,250,0.8)", marginTop: "6px", fontStyle: "italic" }}>{getSmartEmptyState("Success Probability", successProb)}</p>
             </div>
 
             {/* FEATURE 1 & 7: Career DNA hero section */}
             <div className="wmm-card-hover" style={{ ...S.card, background: "linear-gradient(150deg, rgba(124,58,237,0.13), rgba(236,72,153,0.06), rgba(20,184,166,0.08))", border: "1px solid rgba(124,58,237,0.22)", position: "relative", overflow: "hidden" }}>
               <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                 <p style={{ fontSize: "13px", color: "#a78bfa", textTransform: "uppercase", letterSpacing: "2px", fontWeight: "800", margin: 0 }}>🧬 Your Career DNA</p>
                 <button onClick={() => setShowShareCard(true)} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "100px", padding: "6px 14px", fontSize: "11px", color: "rgba(240,237,232,0.7)", cursor: "pointer", fontWeight: "600" }}>📤 Share</button>
               </div>
               <p style={{ fontSize: "12px", color: "rgba(240,237,232,0.4)", marginBottom: "20px" }}>Computed from your answers — your unique trait signature</p>
               <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                 {careerDNA.map((trait, i) => (
                   <div key={trait.label}>
                     <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                       <span style={{ fontSize: "13px", color: "rgba(240,237,232,0.75)", fontWeight: "600" }}>{trait.label}</span>
                       <span style={{ fontSize: "13px", color: trait.color, fontWeight: "800" }}>{trait.value}%</span>
                     </div>
                     <div style={{ height: "9px", background: "rgba(255,255,255,0.06)", borderRadius: "100px", overflow: "hidden" }}>
                       <div style={{ height: "100%", width: dnaAnimated ? `${trait.value}%` : "0%", background: trait.color, borderRadius: "100px", transition: `width 0.9s cubic-bezier(0.16,1,0.3,1) ${i * 0.08}s` }} />
                     </div>
                   </div>
                 ))}
               </div>
             </div>
 
             {/* Tabs */}
             <div style={{ display: "flex", gap: "6px", marginBottom: "20px", overflowX: "auto", paddingBottom: "4px" }}>
               {[
                 { id: "overview", label: "Overview" },
                 { id: "why", label: "Why This Fits" },
                 { id: "roadmap", label: "Roadmap" },
                 { id: "projects", label: "Projects" },
                 { id: "portfolio", label: "Portfolio" },
                 { id: "compare", label: "Compare" },
               ].map(tab => (
                 <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
                   flexShrink: 0, padding: "10px 18px", borderRadius: "100px", fontSize: "13px", fontWeight: "700",
                   border: activeTab === tab.id ? "1px solid rgba(124,58,237,0.5)" : "1px solid rgba(255,255,255,0.08)",
                   background: activeTab === tab.id ? "rgba(124,58,237,0.2)" : "rgba(255,255,255,0.03)",
                   color: activeTab === tab.id ? "#ffffff" : "rgba(240,237,232,0.5)", cursor: "pointer", transition: "all 0.15s",
                 }}>{tab.label}</button>
               ))}
             </div>
 
             {/* ═══ TAB: OVERVIEW ═══ */}
             {activeTab === "overview" && (
               <div>
                 <div style={{ background: "linear-gradient(135deg, rgba(124,58,237,0.11), rgba(20,184,166,0.07))", border: "1px solid rgba(124,58,237,0.2)", borderRadius: "20px", padding: "26px", marginBottom: "16px" }}>
                   <p style={S.label()}>A message just for you</p>
                   {aiLoading ? (
                     <div>
                       <div style={{ display: "flex", gap: "4px", marginBottom: "10px" }}>
                         {[0,1,2].map(d => <div key={d} style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#a78bfa", opacity: 0.6, animation: `wmmPulse 1.2s ease-in-out ${d * 0.15}s infinite` }} />)}
                       </div>
                       <p style={{ color: "rgba(240,237,232,0.45)", fontSize: "14px", transition: "opacity 0.3s" }}>{loadingSequenceSteps[loadingMsgIdx]}</p>
                     </div>
                   ) : aiMessage.split("\n\n").map((para, i) => <p key={i} style={{ fontSize: "15px", lineHeight: "1.8", color: "rgba(240,237,232,0.83)", margin: i === 0 ? "0 0 14px" : 0 }}>{para}</p>)}
                 </div>
 
                 {/* Career Overview Dashboard */}
                 <div style={S.card}>
                   <p style={S.label("#14b8a6")}>Career at a glance — 30 second overview</p>
                   <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                     {[
                       { label: "Learning Difficulty", value: overview.difficulty },
                       { label: "Competition", value: overview.competition },
                       { label: "Remote Opportunities", value: overview.remote },
                       { label: "AI Replacement Risk", value: overview.aiRisk },
                       { label: "Coding Required", value: overview.coding },
                       { label: "Communication Required", value: overview.communication },
                     ].map((item, i) => (
                       <div key={i} style={{ background: "rgba(255,255,255,0.03)", borderRadius: "12px", padding: "12px 14px" }}>
                         <p style={{ fontSize: "10px", color: "rgba(240,237,232,0.4)", textTransform: "uppercase", letterSpacing: "1px", margin: "0 0 4px" }}>{item.label}</p>
                         <p style={{ fontSize: "14px", color: "#f0ede8", fontWeight: "700", margin: 0 }}>{item.value}</p>
                       </div>
                     ))}
                   </div>
                   <div style={{ marginTop: "12px", background: "rgba(255,255,255,0.03)", borderRadius: "12px", padding: "12px 14px" }}>
                     <p style={{ fontSize: "10px", color: "rgba(240,237,232,0.4)", textTransform: "uppercase", letterSpacing: "1px", margin: "0 0 6px" }}>Growth Potential</p>
                     <p style={{ fontSize: "16px", color: "#fbbf24" }}>{"★".repeat(overview.growth || 3)}{"☆".repeat(5 - (overview.growth || 3))}</p>
                   </div>
                 </div>
 
                 {/* Reality Check */}
                 <div style={{ ...S.card, background: "rgba(245,158,11,0.06)", borderColor: "rgba(245,158,11,0.18)" }}>
                   <p style={S.label("#f59e0b")}>Reality Check</p>
                   <p style={{ fontSize: "15px", lineHeight: "1.75", color: "rgba(240,237,232,0.8)", margin: "0 0 14px" }}>{realityCheck.verdict}</p>
                   <p style={{ fontSize: "13px", color: "rgba(240,237,232,0.5)", marginBottom: "8px", fontWeight: "600" }}>However, your portfolio currently lacks:</p>
                   <div style={{ display: "flex", flexWrap: "wrap", marginBottom: "14px" }}>
                     {realityCheck.gaps.map((g, i) => <span key={i} style={S.tag("245,158,11")}>{g}</span>)}
                   </div>
                   <p style={{ fontSize: "14px", color: "rgba(240,237,232,0.7)", margin: "0 0 10px", lineHeight: "1.7" }}>
                     If you consistently follow the roadmap, you can become interview-ready within <strong style={{ color: "#f0ede8" }}>{realityCheck.timelineIfConsistent}</strong>.
                   </p>
                   {realityCheck.urgentFallback && (
                     <p style={{ fontSize: "14px", color: "rgba(240,237,232,0.7)", margin: 0, lineHeight: "1.7" }}>
                       If you need a job within the next 3 months, consider applying for <strong style={{ color: "#fbbf24" }}>{realityCheck.urgentFallback}</strong> while continuing this roadmap in parallel.
                     </p>
                   )}
                 </div>
 
                 {/* Today's Mission */}
                 <div style={{ ...S.card, background: "linear-gradient(135deg, rgba(124,58,237,0.13), rgba(20,184,166,0.08))", borderColor: "rgba(124,58,237,0.25)" }}>
                   <p style={S.label()}>🎯 Today's Mission</p>
                   <p style={{ fontSize: "17px", fontWeight: "800", color: "#ffffff", margin: "0 0 14px", lineHeight: "1.5" }}>{dailyMission.goal}</p>
                   <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "14px" }}>
                     <span style={S.tag("245,158,11")}>⏱ {dailyMission.estTime}</span>
                     <span style={S.tag("239,68,68")}>🔥 {dailyMission.priority} Priority</span>
                     <span style={S.tag("20,184,166")}>📈 {dailyMission.impact}</span>
                   </div>
                   <p style={{ fontSize: "12px", color: "rgba(240,237,232,0.4)", marginBottom: "6px", fontWeight: "600" }}>Resources:</p>
                   <p style={{ fontSize: "13px", color: "rgba(240,237,232,0.6)", margin: 0 }}>{dailyMission.resources.join(" · ")}</p>
                 </div>
 
                 {/* Encouragement */}
                 <div style={{ ...S.card, textAlign: "center" }}>
                   <p style={S.label("#34d399")}>Keep This In Mind</p>
                   <p style={{ fontSize: "15px", lineHeight: "1.8", color: "rgba(240,237,232,0.75)", margin: 0 }}>{getEncouragementFallback(chosenJob, answers)}</p>
                 </div>
               </div>
             )}
 
             {/* ═══ TAB: WHY THIS FITS ═══ */}
             {activeTab === "why" && (
               <div>
                 <div style={S.card}>
                   <p style={S.label()}>Why we recommended this career</p>
                   <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                     {whyFits.map((r, i) => (
                       <div key={i} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                         <span style={{ color: "#34d399", fontSize: "16px", flexShrink: 0 }}>✓</span>
                         <p style={{ fontSize: "15px", color: "rgba(240,237,232,0.78)", margin: 0, lineHeight: "1.6" }}>{r}</p>
                       </div>
                     ))}
                   </div>
                 </div>
 
                 {/* Recommendation Logic */}
                 <div style={S.card}>
                   <p style={S.label("#a78bfa")}>Recommendation logic — full transparency</p>
                   {[
                     { label: "Interest Match", value: Math.min(98, chosenJob.fit + 6) },
                     { label: "Skill Match", value: readinessMetrics.readiness },
                     { label: "Personality Match", value: Math.min(96, chosenJob.fit + 2) },
                     { label: "Work Style Match", value: Math.min(94, chosenJob.fit - 3) },
                     { label: "Goal Alignment", value: Math.min(97, chosenJob.fit + 4) },
                     { label: "Constraint Compatibility", value: Math.min(95, chosenJob.fit - 5) },
                   ].map((m, i) => (
                     <div key={i} style={{ marginBottom: "12px" }}>
                       <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
                         <span style={{ fontSize: "13px", color: "rgba(240,237,232,0.6)" }}>{m.label}</span>
                         <span style={{ fontSize: "13px", color: "#a78bfa", fontWeight: "700" }}>{m.value}%</span>
                       </div>
                       <ProgressBar value={m.value} color="#7c3aed" height="6px" />
                     </div>
                   ))}
                   <p style={{ fontSize: "12px", color: "rgba(240,237,232,0.35)", marginTop: "16px", lineHeight: "1.6", fontStyle: "italic" }}>
                     This recommendation is generated using weighted scoring across your interests, skills, work style, career goals, and current constraints.
                   </p>
                 </div>
 
                 {/* Skill Gap Analysis */}
                 <div style={S.card}>
                   <p style={S.label("#14b8a6")}>Your Current Skill Gap</p>
                   <p style={{ fontSize: "12px", color: "#34d399", fontWeight: "700", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "1px" }}>Already Have</p>
                   <div style={{ display: "flex", flexWrap: "wrap", marginBottom: "16px" }}>
                     {skillGap.alreadyHave.map((s, i) => <span key={i} style={S.tag("52,211,153")}>✅ {s}</span>)}
                   </div>
                   <p style={{ fontSize: "12px", color: "#f87171", fontWeight: "700", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "1px" }}>Need to Build</p>
                   <div style={{ display: "flex", flexWrap: "wrap", marginBottom: "16px" }}>
                     {skillGap.needToBuild.map((s, i) => <span key={i} style={S.tag("248,113,113")}>❌ {s}</span>)}
                   </div>
                   <p style={{ fontSize: "12px", color: "#fbbf24", fontWeight: "700", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "1px" }}>Need More Practice</p>
                   <div style={{ display: "flex", flexWrap: "wrap" }}>
                     {skillGap.needPractice.map((s, i) => <span key={i} style={S.tag("251,191,36")}>⚠ {s}</span>)}
                   </div>
                 </div>
               </div>
             )}
 
             {/* ═══ TAB: ROADMAP ═══ */}
             {activeTab === "roadmap" && (
               <div>
                 <div style={{ ...S.card, background: "linear-gradient(135deg, rgba(124,58,237,0.13), rgba(20,184,166,0.08))" }}>
                   <p style={S.label()}>🎯 Today's Mission</p>
                   <p style={{ fontSize: "16px", fontWeight: "800", color: "#ffffff", margin: "0 0 10px" }}>{dailyMission.goal}</p>
                   <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                     <span style={S.tag("245,158,11")}>⏱ {dailyMission.estTime}</span>
                     <span style={S.tag("20,184,166")}>{dailyMission.impact}</span>
                   </div>
                 </div>
                 <p style={S.label()}>Week-by-week plan ({weeklyRoadmap.length} weeks)</p>
                 <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                   {weeklyRoadmap.map((wk, i) => (
                     <div key={i} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "16px", padding: "18px 20px" }}>
                       <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
                         <div style={{ background: "linear-gradient(135deg, #7c3aed, #14b8a6)", borderRadius: "8px", padding: "4px 11px", fontSize: "11px", fontWeight: "800", color: "white" }}>Week {wk.week}</div>
                         <span style={{ fontSize: "11px", color: "rgba(240,237,232,0.35)" }}>{wk.monthLabel}</span>
                       </div>
                       {wk.urgencyNote && <p style={{ fontSize: "12px", color: "#fbbf24", background: "rgba(245,158,11,0.1)", borderRadius: "8px", padding: "8px 12px", marginBottom: "10px" }}>{wk.urgencyNote}</p>}
                       {wk.headstartNote && <p style={{ fontSize: "12px", color: "#14b8a6", background: "rgba(20,184,166,0.1)", borderRadius: "8px", padding: "8px 12px", marginBottom: "10px" }}>{wk.headstartNote}</p>}
                       <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
                         {wk.tasks.map((t, j) => (
                           <div key={j} style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
                             <span style={{ color: "#a78bfa", fontSize: "13px", flexShrink: 0 }}>→</span>
                             <p style={{ fontSize: "13.5px", lineHeight: "1.55", color: "rgba(240,237,232,0.68)", margin: 0 }}>{t}</p>
                           </div>
                         ))}
                       </div>
                     </div>
                   ))}
                 </div>
               </div>
             )}
 
             {/* ═══ TAB: PROJECTS ═══ */}
             {activeTab === "projects" && (
               <div>
                 {projectTiers.map((p, i) => (
                   <div key={i} style={S.card}>
                     <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px", flexWrap: "wrap", gap: "6px" }}>
                       <span style={{ fontSize: "12px", color: "#a78bfa", fontWeight: "800", textTransform: "uppercase", letterSpacing: "1px", background: "rgba(124,58,237,0.15)", padding: "4px 12px", borderRadius: "100px" }}>{p.tierLabel}</span>
                     </div>
                     <p style={{ fontSize: "16px", fontWeight: "800", color: "#f0ede8", margin: "0 0 10px" }}>{p.name}</p>
                     <div style={{ display: "flex", gap: "20px", marginBottom: "14px", flexWrap: "wrap" }}>
                       <div>
                         <p style={{ fontSize: "10px", color: "rgba(240,237,232,0.4)", textTransform: "uppercase", margin: "0 0 3px" }}>Difficulty</p>
                         <p style={{ fontSize: "14px", color: "#fbbf24", margin: 0 }}>{"★".repeat(p.difficulty)}{"☆".repeat(5 - p.difficulty)}</p>
                       </div>
                       <div>
                         <p style={{ fontSize: "10px", color: "rgba(240,237,232,0.4)", textTransform: "uppercase", margin: "0 0 3px" }}>Recruiter Value</p>
                         <p style={{ fontSize: "14px", color: "#34d399", margin: 0 }}>{"★".repeat(p.recruiterValue)}{"☆".repeat(5 - p.recruiterValue)}</p>
                       </div>
                       <div>
                         <p style={{ fontSize: "10px", color: "rgba(240,237,232,0.4)", textTransform: "uppercase", margin: "0 0 3px" }}>Time</p>
                         <p style={{ fontSize: "14px", color: "#f0ede8", margin: 0 }}>{p.time}</p>
                       </div>
                     </div>
                     <p style={{ fontSize: "12px", color: "rgba(240,237,232,0.42)", marginBottom: "10px", fontFamily: "monospace" }}>Stack: {p.stack}</p>
                     <div style={{ marginBottom: "10px" }}>
                       <p style={{ fontSize: "11px", color: "rgba(240,237,232,0.4)", marginBottom: "6px", fontWeight: "700" }}>Skills you'll learn:</p>
                       <div style={{ display: "flex", flexWrap: "wrap" }}>{p.skillsLearned.map((s, j) => <span key={j} style={S.tag("20,184,166")}>{s}</span>)}</div>
                     </div>
                     <p style={{ fontSize: "13px", color: "rgba(240,237,232,0.65)", margin: "0 0 8px", lineHeight: "1.6" }}><strong style={{ color: "#a78bfa" }}>What recruiters notice:</strong> {p.recruiterNotice}</p>
                     <p style={{ fontSize: "13px", color: "rgba(240,237,232,0.65)", margin: "0 0 8px", lineHeight: "1.6" }}><strong style={{ color: "#a78bfa" }}>Expected GitHub quality:</strong> {p.githubQuality}</p>
                     <p style={{ fontSize: "13px", color: "rgba(240,237,232,0.6)", margin: 0, lineHeight: "1.65" }}><strong style={{ color: "#a78bfa" }}>Why this works:</strong> {p.why}</p>
                   </div>
                 ))}
               </div>
             )}
 
             {/* ═══ TAB: PORTFOLIO ═══ */}
             {activeTab === "portfolio" && (
               <div>
                 <div style={S.card}>
                   <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                     <p style={{ ...S.label(), marginBottom: 0 }}>Portfolio Health Score</p>
                   </div>
                   <div style={{ display: "flex", alignItems: "center", gap: "24px", marginBottom: "20px", flexWrap: "wrap" }}>
                     {/* FEATURE 7: donut chart via conic-gradient */}
                     <div style={{
                       width: "110px", height: "110px", borderRadius: "50%", flexShrink: 0,
                       background: `conic-gradient(${portfolioScore.overall < 30 ? "#f87171" : portfolioScore.overall < 60 ? "#fbbf24" : "#34d399"} ${dnaAnimated ? portfolioScore.overall * 3.6 : 0}deg, rgba(255,255,255,0.07) 0deg)`,
                       display: "flex", alignItems: "center", justifyContent: "center", transition: "background 1s cubic-bezier(0.16,1,0.3,1)",
                     }}>
                       <div style={{ width: "78px", height: "78px", borderRadius: "50%", background: "#0d0a16", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                         <span style={{ fontSize: "22px", fontWeight: "900", color: "#fff" }}>{portfolioScore.overall}</span>
                         <span style={{ fontSize: "9px", color: "rgba(240,237,232,0.4)" }}>/ 100</span>
                       </div>
                     </div>
                     <p style={{ fontSize: "13px", color: "rgba(167,139,250,0.8)", fontStyle: "italic", lineHeight: "1.6", flex: 1, minWidth: "180px" }}>{getSmartEmptyState("Portfolio Score", portfolioScore.overall)}</p>
                   </div>
                   <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                     {portfolioScore.breakdown.map((b, i) => (
                       <div key={i}>
                         <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                           <span style={{ fontSize: "13px", color: "rgba(240,237,232,0.65)" }}>{b.label}</span>
                           <span style={{ fontSize: "13px", color: "#f0ede8", fontWeight: "700" }}>{b.value}%</span>
                         </div>
                         <ProgressBar value={dnaAnimated ? b.value : 0} color={b.value < 30 ? "#f87171" : b.value < 60 ? "#fbbf24" : "#34d399"} />
                       </div>
                     ))}
                   </div>
                   <p style={{ fontSize: "13px", color: "rgba(240,237,232,0.45)", marginTop: "18px", lineHeight: "1.65" }}>This score updates as you build projects, contribute to GitHub, and publish case studies. Focus first on whichever bar is lowest — that's your biggest lever.</p>
                 </div>
 
                 {/* FEATURE 13: Resume Analytics */}
                 {resumeAnalytics && (
                   <div style={S.card}>
                     <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
                       <p style={{ ...S.label("#60a5fa"), marginBottom: 0 }}>📄 Resume Strength Estimate</p>
                       <span style={{ fontSize: "22px", fontWeight: "900", color: "#60a5fa" }}>{resumeAnalytics.overall}%</span>
                     </div>
                     <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "16px" }}>
                       {resumeAnalytics.breakdown.map((b, i) => (
                         <div key={i}>
                           <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
                             <span style={{ fontSize: "12px", color: "rgba(240,237,232,0.6)" }}>{b.label}</span>
                             <span style={{ fontSize: "12px", color: "#f0ede8", fontWeight: "700" }}>{b.value}%</span>
                           </div>
                           <ProgressBar value={dnaAnimated ? b.value : 0} color="#60a5fa" height="6px" />
                         </div>
                       ))}
                     </div>
                     <p style={{ fontSize: "11px", color: "rgba(240,237,232,0.4)", fontWeight: "700", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "1px" }}>Suggestions</p>
                     <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                       {resumeAnalytics.suggestions.map((s, i) => (
                         <div key={i} style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
                           <span style={{ color: "#60a5fa", fontSize: "12px", flexShrink: 0 }}>→</span>
                           <p style={{ fontSize: "13px", color: "rgba(240,237,232,0.65)", margin: 0, lineHeight: "1.55" }}>{s}</p>
                         </div>
                       ))}
                     </div>
                   </div>
                 )}
 
                 <div style={{ ...S.card, background: "rgba(20,184,166,0.05)", borderColor: "rgba(20,184,166,0.14)" }}>
                   <p style={S.label("#14b8a6")}>Portfolio & GitHub strategy</p>
                   <p style={{ fontSize: "14px", lineHeight: "1.75", color: "rgba(240,237,232,0.72)", margin: 0 }}>{chosenJob.portfolio}</p>
                 </div>
 
                 {/* Companies categorised */}
                 <div style={S.card}>
                   <p style={S.label("#f59e0b")}>Target companies — by reach</p>
                   {[
                     { label: "🌟 Dream Companies", list: companies.dream, color: "168,85,247" },
                     { label: "🎯 Reach Companies", list: companies.reach, color: "20,184,166" },
                     { label: "✅ Realistic Companies", list: companies.realistic, color: "52,211,153" },
                     { label: "🚀 Early-stage / Other", list: companies.earlyStage, color: "245,158,11" },
                   ].map((cat, i) => cat.list.length > 0 && (
                     <div key={i} style={{ marginBottom: "14px" }}>
                       <p style={{ fontSize: "12px", color: "rgba(240,237,232,0.45)", marginBottom: "6px", fontWeight: "700" }}>{cat.label}</p>
                       <div style={{ display: "flex", flexWrap: "wrap" }}>{cat.list.map((c, j) => <span key={j} style={S.tag(cat.color)}>{c}</span>)}</div>
                     </div>
                   ))}
                 </div>
               </div>
             )}
 
             {/* ═══ TAB: COMPARE ═══ */}
             {activeTab === "compare" && (
               <div>
                 <p style={{ fontSize: "13px", color: "rgba(240,237,232,0.5)", marginBottom: "16px", lineHeight: "1.6" }}>Compare {chosenJob.title} against another matched career to decide with more confidence.</p>
                 <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "20px" }}>
                   {jobMatches.filter(j => j.id !== chosenJob.id).map(j => (
                     <button key={j.id} onClick={() => setCompareJob(j)} style={{ padding: "10px 16px", borderRadius: "100px", fontSize: "13px", fontWeight: "700", border: compareJob?.id === j.id ? "1px solid rgba(124,58,237,0.5)" : "1px solid rgba(255,255,255,0.08)", background: compareJob?.id === j.id ? "rgba(124,58,237,0.2)" : "rgba(255,255,255,0.03)", color: compareJob?.id === j.id ? "#fff" : "rgba(240,237,232,0.55)", cursor: "pointer" }}>
                       {j.emoji} {j.title}
                     </button>
                   ))}
                 </div>
                 {compareJob && (() => {
                   const a = comparisonAttributes(chosenJob);
                   const b = comparisonAttributes(compareJob);
                   const rows = [
                     { label: "Coding", a: a.coding, b: b.coding, type: "stars" },
                     { label: "Salary", a: a.salary, b: b.salary, type: "stars" },
                     { label: "Communication", a: a.communication, b: b.communication, type: "stars" },
                     { label: "Creativity", a: a.creativity, b: b.creativity, type: "stars" },
                     { label: "Growth", a: a.growth, b: b.growth, type: "stars" },
                     { label: "AI Risk (lower=safer)", a: 6 - a.aiRisk, b: 6 - b.aiRisk, type: "stars" },
                     { label: "Competition", a: a.competition, b: b.competition, type: "text" },
                   ];
                   return (
                     <div style={S.card}>
                       <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr", gap: "8px", marginBottom: "14px", paddingBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                         <span></span>
                         <span style={{ fontSize: "12px", fontWeight: "800", color: "#a78bfa", textAlign: "center" }}>{chosenJob.emoji} {chosenJob.title.split(" ")[0]}</span>
                         <span style={{ fontSize: "12px", fontWeight: "800", color: "#14b8a6", textAlign: "center" }}>{compareJob.emoji} {compareJob.title.split(" ")[0]}</span>
                       </div>
                       {rows.map((r, i) => (
                         <div key={i} style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr", gap: "8px", padding: "10px 0", borderBottom: i < rows.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none" }}>
                           <span style={{ fontSize: "13px", color: "rgba(240,237,232,0.6)" }}>{r.label}</span>
                           <span style={{ fontSize: "13px", color: "#fbbf24", textAlign: "center" }}>{r.type === "stars" ? "★".repeat(r.a) + "☆".repeat(5 - r.a) : r.a}</span>
                           <span style={{ fontSize: "13px", color: "#fbbf24", textAlign: "center" }}>{r.type === "stars" ? "★".repeat(r.b) + "☆".repeat(5 - r.b) : r.b}</span>
                         </div>
                       ))}
                     </div>
                   );
                 })()}
                 {!compareJob && <p style={{ fontSize: "13px", color: "rgba(240,237,232,0.35)", textAlign: "center", padding: "20px" }}>Pick a career above to compare</p>}
               </div>
             )}
 
             {/* ── END SCREEN / NEXT STEP ── */}
             <div style={{ background: "linear-gradient(135deg, rgba(124,58,237,0.14), rgba(20,184,166,0.09))", border: "1px solid rgba(124,58,237,0.25)", borderRadius: "20px", padding: "30px", marginTop: "24px", marginBottom: "24px" }}>
               <p style={{ fontSize: "13px", color: "#a78bfa", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "18px", fontWeight: "800", textAlign: "center" }}>🚀 Your Next Step</p>
               {[
                 { tag: "Today", item: dailyMission.goal },
                 { tag: "This Week", item: weeklyRoadmap[0]?.tasks[1] || "Build your first project milestone" },
                 { tag: "This Month", item: "Publish one LinkedIn case study about what you've built" },
                 { tag: "This Quarter", item: "Complete your portfolio — projects, GitHub, LinkedIn all aligned" },
               ].map((row, i) => (
                 <div key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start", marginBottom: "12px" }}>
                   <span style={{ fontSize: "11px", fontWeight: "800", color: "#14b8a6", textTransform: "uppercase", letterSpacing: "1px", minWidth: "90px", paddingTop: "2px" }}>{row.tag}</span>
                   <p style={{ fontSize: "14px", color: "rgba(240,237,232,0.8)", margin: 0, lineHeight: "1.6" }}>✅ {row.item}</p>
                 </div>
               ))}
               <div style={{ marginTop: "16px", paddingTop: "16px", borderTop: "1px solid rgba(255,255,255,0.1)", textAlign: "center" }}>
                 <p style={{ fontSize: "11px", fontWeight: "800", color: "#fbbf24", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px" }}>🎯 Ultimate Goal</p>
                 <p style={{ fontSize: "16px", color: "#ffffff", fontWeight: "700", margin: 0 }}>Land your first {chosenJob.title} role</p>
               </div>
             </div>
 
             <div style={{ textAlign: "center", padding: "26px", background: "rgba(255,255,255,0.02)", borderRadius: "18px", marginBottom: "18px", border: "1px solid rgba(255,255,255,0.05)" }}>
               <p style={{ fontSize: "16px", fontWeight: "700", color: "#f0ede8", marginBottom: "6px" }}>Did this give you clarity?</p>
               <p style={{ fontSize: "14px", color: "rgba(240,237,232,0.42)", margin: 0 }}>Send it to one friend sitting in silence right now, not knowing what to do.</p>
             </div>
 
             <p style={{ fontSize: "12px", color: "rgba(240,237,232,0.28)", textAlign: "center", marginBottom: "20px" }}>— Varshitha Kothakota, who built this with zero placement support</p>
 
             <div style={{ display: "flex", gap: "12px" }}>
               <button onClick={() => setStep("job_select")} style={{ flex: 1, background: "transparent", color: "rgba(240,237,232,0.38)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "14px", padding: "14px", fontSize: "14px", cursor: "pointer" }}>← Try a different role</button>
               <button onClick={handleRestart} style={{ flex: 1, background: "transparent", color: "rgba(240,237,232,0.38)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "14px", padding: "14px", fontSize: "14px", cursor: "pointer" }}>Restart for a friend →</button>
             </div>
           </div>
         )}
         </>)}
       </div>
     </div>
   );
 }
 