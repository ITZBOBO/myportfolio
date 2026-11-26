export interface BoboActionLink {
  label: string;
  href: string;
  external?: boolean;
  download?: boolean;
}

export interface BoboReply {
  text: string;
  topicId: string;
  actions?: BoboActionLink[];
  followUps?: string[];
  emotion?: 'happy' | 'wave' | 'think';
}

interface KnowledgeEntry {
  id: string;
  phrases: string[]; // High-weight multi-word matches (+6 each)
  keywords: string[]; // Standard keyword matches (+2.5 each)
  reply: Omit<BoboReply, 'topicId'>;
}

const AI_ENDPOINT = import.meta.env.VITE_BOBO_AI_ENDPOINT as string | undefined;

export const INITIAL_SUGGESTIONS = [
  'Who is Agboola Enoch?',
  'Why should we hire him?',
  'Tell me about RUNSA Voting',
  'What AI apps has he built?',
  'What is his tech stack?',
  'How can I contact him?',
];

const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    id: 'greeting',
    phrases: [
      'who are you',
      'what are you',
      'your name',
      'can you wave',
      'say hi',
      'hello bobo',
      'hey bobo',
      'good morning',
      'good afternoon',
      'good evening',
    ],
    keywords: ['hi', 'hello', 'hey', 'yo', 'sup', 'wave', 'pet', 'cat', 'mascot'],
    reply: {
      text: "Hi! I'm Bobo's AI — Agboola Enoch's interactive portfolio companion. I'm trained on Enoch's 2026 CV, projects, tech stack, and experience. Ask me anything about his work or how to hire him!",
      emotion: 'wave',
      actions: [
        { label: 'View Projects', href: '#projects' },
        { label: 'Download CV', href: '/Enoch_Agboola_CV_2026.pdf', download: true },
      ],
      followUps: ['Who is Agboola Enoch?', 'Why should we hire him?', 'What AI apps has he built?'],
    },
  },
  {
    id: 'who_is_enoch',
    phrases: [
      'who is enoch',
      'who is agboola',
      'who is bobo',
      'tell me about enoch',
      'tell me about him',
      'about enoch',
      'introduce enoch',
      'background summary',
      'about yourself',
    ],
    keywords: ['enoch', 'agboola', 'aduragbemi', 'itzbobo', 'bio', 'summary', 'profile', 'about'],
    reply: {
      text: "Agboola Enoch Aduragbemi (ITZBOBO) is a Junior Full-Stack Developer specializing in AI-integrated web applications. Graduating with a BSc in Computer Science from Redeemer's University (2026), he builds production apps with Next.js 14, TypeScript, Node.js, PostgreSQL, and the Anthropic Claude API.\n\nHighlights: Led backend development on Redeemer's University's RUNSA Digital Voting System (adopted in 2026), and solo-built RepoPilot, SocioBud, and BOBO AI.",
      emotion: 'happy',
      actions: [
        { label: 'About Section', href: '#about' },
        { label: 'View Full CV', href: '/Enoch_Agboola_CV_2026.pdf', external: true },
      ],
      followUps: ['Why should we hire him?', 'Tell me about RUNSA Voting', 'What is his tech stack?'],
    },
  },
  {
    id: 'why_hire',
    phrases: [
      'why hire',
      'why should we hire',
      'what makes him stand out',
      'biggest strength',
      'strengths',
      'good fit',
      'best achievement',
      'proudest project',
      'impressive',
    ],
    keywords: ['hire', 'standout', 'strength', 'strongest', 'value', 'achievement', 'best', 'recommend'],
    reply: {
      text: "Here's what makes Enoch stand out for engineering teams & clients:\n1. Real Institutional Shipping — He led backend architecture on the RUNSA Digital Voting System, officially adopted by Redeemer's University in 2026 with SHA-256 vote hashing & hash-chain audit logs.\n2. End-to-End Solo Product Builder — He built full SaaS apps (RepoPilot, SocioBud, BOBO AI) covering auth, Stripe billing, Redis queues, and Claude API integration.\n3. Strong UI + Backend Balance — Comfortable designing 26-screen UI systems and GSAP animations while writing strict Zod-validated PostgreSQL/Prisma APIs.\n4. Verified AI & Dev Credentials — Certified by Anthropic, Google, and Meta.",
      emotion: 'happy',
      actions: [
        { label: 'Download 2026 CV', href: '/Enoch_Agboola_CV_2026.pdf', download: true },
        { label: 'Book a 30m Call', href: 'https://calendly.com/enochbobo28/30min', external: true },
      ],
      followUps: ['Tell me about RUNSA Voting', 'Is he available for remote work?', 'What certifications does he have?'],
    },
  },
  {
    id: 'repopilot',
    phrases: [
      'repo pilot',
      'commit scheduler',
      'github assistant',
      'github saas',
      'built-in code editor',
      'readme generation',
    ],
    keywords: ['repopilot', 'octokit', 'readme', 'commit', 'scheduler'],
    reply: {
      text: "RepoPilot is a solo AI-powered GitHub assistant SaaS Enoch built for CS students and junior developers.\n• Stack: Next.js 14, TypeScript, Supabase, Anthropic Claude API, Octokit, Stripe\n• Features: AI portfolio project suggestions, automated README & commit plan generation, a Commit Scheduler that outputs real code files, GitHub OAuth via Octokit, a built-in code editor to review commits, and Stripe billing (Free tier + Pro at $9/month or $49 lifetime).",
      emotion: 'happy',
      actions: [
        { label: 'RepoPilot GitHub', href: 'https://github.com/ITZBOBO/RepoPilot', external: true },
        { label: 'View Projects', href: '#projects' },
      ],
      followUps: ['Tell me about SocioBud', 'Tell me about BOBO AI', 'Does he know Stripe & OAuth?'],
    },
  },
  {
    id: 'runsa_security',
    phrases: [
      'runsa security',
      'prevent duplicate votes',
      'duplicate vote',
      'hash chain',
      'hash-chain',
      'vote hashing',
      'tamper evident',
      'tamper-evident',
      'token blacklisting',
      'audit log',
      'how secure is runsa',
    ],
    keywords: ['sha-256', 'sha256', 'rbac', 'bcrypt', 'blacklisting', 'tamper', 'auditor', 'cryptographic'],
    reply: {
      text: "Security was Enoch's core focus as Backend Lead on the RUNSA Digital Voting System:\n• Identity & Roles: JWT auth with Axios interceptors, bcrypt password hashing, Redis token blacklisting on logout, and 4-role RBAC (Voter, Admin, Super Admin, Independent Auditor).\n• Vote Integrity: SHA-256 vote hashing paired with strict one-vote-per-position PostgreSQL constraints so duplicate votes are impossible at the DB level.\n• Auditability: A tamper-evident hash-chain audit log recording election lifecycle events.",
      emotion: 'happy',
      actions: [
        { label: 'RUNSA Live Portal', href: 'https://voting-frontend-cyan-nine.vercel.app/login', external: true },
      ],
      followUps: ['Tell me about RUNSA Voting', 'What backend stack does he use?'],
    },
  },
  {
    id: 'runsa',
    phrases: [
      'runsa voting',
      'voting system',
      'digital voting',
      'final year project',
      'student election',
      'election platform',
    ],
    keywords: ['runsa', 'voting', 'election', 'voter', 'adopted'],
    reply: {
      text: "The RUNSA Digital Voting System was Enoch's final-year project and was officially adopted by Redeemer's University in 2026.\n• Role: Led backend development (Node.js, Express, PostgreSQL, Prisma, election lifecycle) and built the Next.js 14 frontend (Zustand, React Query, Axios JWT interceptors, role-based routing) deployed on Vercel.\n• Security: JWT auth, 4-role RBAC, bcrypt, Redis token blacklisting, SHA-256 vote hashing, one-vote-per-position DB constraints, and a tamper-evident hash-chain audit log.",
      emotion: 'happy',
      actions: [
        { label: 'Open Live Portal', href: 'https://voting-frontend-cyan-nine.vercel.app/login', external: true },
        { label: 'See Projects', href: '#projects' },
      ],
      followUps: ['How does RUNSA prevent duplicate votes?', 'Tell me about RepoPilot', 'What backend stack does he use?'],
    },
  },
  {
    id: 'sociobud',
    phrases: [
      'socio bud',
      'social media saas',
      'social media management',
      '26 screens',
      'design system',
      'post scheduling',
    ],
    keywords: ['sociobud', 'bullmq', 'upstash', 'cloudinary', 'clerk', 'scheduling'],
    reply: {
      text: "SocioBud is a solo AI social media management SaaS built by Enoch for post scheduling, analytics, AI content generation, and team approval workflows.\n• Stack: Next.js, React, TypeScript, Tailwind CSS, Clerk auth, Supabase PostgreSQL, BullMQ + Upstash Redis for queued scheduling, Anthropic Claude API (brand-context & performance-aware assistant), Cloudinary, Stripe, Vercel, and Railway.\n• UI: Delivered Design System v1.0 spanning 26 screens.",
      emotion: 'happy',
      actions: [
        { label: 'SocioBud GitHub', href: 'https://github.com/ITZBOBO/sociobud', external: true },
      ],
      followUps: ['Tell me about RepoPilot', 'Tell me about BOBO AI', 'What AI apps has he built?'],
    },
  },
  {
    id: 'bobo_ai',
    phrases: [
      'bobo ai',
      'contextual memory',
      'productivity assistant',
      'research assistant',
      'memory extraction',
      'private repo',
    ],
    keywords: ['memory', 'extraction', 'walkthrough', 'continuous', 'specialized'],
    reply: {
      text: "BOBO AI is Enoch's in-progress solo AI assistant for research, coding, career, and productivity workflows—organized around multiple specialized contexts inside one continuous conversation.\n• Key Innovation: Contextual memory with post-conversation extraction and confidence-based memory handling.\n• Stack: Anthropic Claude API, TypeScript, Node.js, REST APIs, and Docker.\n• Note: The repository is private, and Enoch offers live walkthroughs on request!",
      emotion: 'happy',
      actions: [{ label: 'Request Walkthrough', href: '#contact' }],
      followUps: ['How does Enoch use the Claude API?', 'Tell me about RepoPilot'],
    },
  },
  {
    id: 'concept_projects',
    phrases: [
      'heritage cinema',
      'concept projects',
      'pitch projects',
      'web3 token',
      'staking calculator',
      'outerwear brand',
      'e-commerce',
      'ecommerce',
    ],
    keywords: ['techstream', 'heritage', 'cinema', 'frzn', 'igloo', '$igloo', 'web3', 'staking', 'pitch', 'store'],
    reply: {
      text: "In addition to his SaaS platforms, Enoch built 4 live web & pitch concept projects:\n• TechStream (techstreamapp.netlify.app) — React & Firebase e-commerce store with auth, wishlist, reviews, product filtering, and cart management.\n• Heritage Cinema (heritage-cinema.vercel.app) — React + GSAP responsive cinema website built to pitch to a cinema.\n• FRZN (frzn.netlify.app) — Outerwear landing page with a product grid & live cart sidebar.\n• $IGLOO (iglooo.netlify.app) — Single-file Web3 landing page with wallet-connect modal, staking calculator & roadmap.",
      emotion: 'happy',
      actions: [
        { label: 'View Projects', href: '#projects' },
        { label: 'Heritage Cinema', href: 'https://heritage-cinema.vercel.app', external: true },
        { label: 'TechStream Live', href: 'https://techstreamapp.netlify.app/', external: true },
      ],
      followUps: ['What AI apps has he built?', 'Does he know GSAP & animations?'],
    },
  },
  {
    id: 'ai_work',
    phrases: [
      'ai apps',
      'ai projects',
      'claude api',
      'anthropic',
      'prompt engineering',
      'structured outputs',
      'artificial intelligence',
      'llm',
    ],
    keywords: ['ai', 'claude', 'anthropic', 'prompt', 'prompts', 'structured', 'agents'],
    reply: {
      text: "AI-integrated applications are Enoch's specialty! He holds the Anthropic Claude AI Certificate and Google AI Professional Certificate, and actively builds with the Anthropic Claude API (prompt engineering, structured JSON outputs, and contextual memory).\n\nHis AI builds include:\n• RepoPilot — AI README, commit plan & code-file scheduler\n• SocioBud — Brand-context AI social media assistant\n• BOBO AI — Multi-context research & coding assistant with confidence-based memory.",
      emotion: 'happy',
      actions: [
        { label: 'See AI Projects', href: '#projects' },
        { label: 'View Certifications', href: '#experience' },
      ],
      followUps: ['Tell me about RepoPilot', 'Tell me about BOBO AI', 'What certifications does he have?'],
    },
  },
  {
    id: 'projects_overview',
    phrases: ['all projects', 'what has he built', 'his projects', 'featured work', 'best projects', 'recent work'],
    keywords: ['projects', 'project', 'built', 'portfolio', 'apps', 'saas', 'work'],
    reply: {
      text: "Enoch has 8 featured projects spanning AI SaaS, institutional full-stack systems, and pitch concepts:\n1. RepoPilot — AI GitHub Assistant SaaS (Next.js 14, Supabase, Claude API, Octokit, Stripe)\n2. RUNSA Digital Voting System — Adopted by Redeemer's University in 2026\n3. SocioBud — AI Social Media Management SaaS (Clerk, Supabase, BullMQ + Redis, 26-screen UI)\n4. BOBO AI — Multi-context AI assistant with contextual memory (Docker, Claude API)\n5. TechStream (Firebase E-Commerce), Heritage Cinema (GSAP), FRZN, and $IGLOO (Web3).",
      emotion: 'happy',
      actions: [
        { label: 'Jump to Projects', href: '#projects' },
        { label: 'GitHub (@ITZBOBO)', href: 'https://github.com/ITZBOBO', external: true },
      ],
      followUps: ['Tell me about RUNSA Voting', 'Tell me about RepoPilot', 'Tell me about SocioBud'],
    },
  },
  {
    id: 'frontend_skills',
    phrases: ['frontend stack', 'front end', 'front-end', 'ui design', 'animations', 'css framework'],
    keywords: ['frontend', 'react', 'nextjs', 'next.js', 'tailwind', 'shadcn', 'gsap', 'three.js', 'figma', 'html', 'css', 'zustand'],
    reply: {
      text: "On the frontend, Enoch builds fast, responsive interfaces using:\n• Frameworks & Languages: Next.js 14 (App Router), React.js, TypeScript, JavaScript (ES6+), HTML5, CSS3\n• Styling & Motion: Tailwind CSS, shadcn/ui, GSAP animations, Three.js, and Figma design systems (including a 26-screen system for SocioBud)\n• State & Data: Zustand, React Query, and Axios with JWT injection & interceptors.",
      emotion: 'happy',
      actions: [{ label: 'Jump to Skills', href: '#skills' }],
      followUps: ['What backend stack does he use?', 'Tell me about SocioBud'],
    },
  },
  {
    id: 'backend_skills',
    phrases: ['backend stack', 'back end', 'back-end', 'database', 'rest api', 'server side', 'authentication'],
    keywords: ['backend', 'node', 'nodejs', 'express', 'postgresql', 'postgres', 'prisma', 'supabase', 'redis', 'mongodb', 'firebase', 'jwt', 'zod', 'sql', 'api'],
    reply: {
      text: "On the backend & data layer, Enoch works with:\n• Runtime & APIs: Node.js, Express.js, REST API design, Zod validation, Socket.io\n• Databases & Queues: PostgreSQL, Prisma ORM, Supabase, Firebase, MongoDB, Redis, and BullMQ + Upstash Redis for background job scheduling\n• Security & Auth: JWT authentication, RBAC, bcrypt, SHA-256 hashing, Redis token blacklisting, Clerk, and GitHub OAuth (Octokit).",
      emotion: 'happy',
      actions: [{ label: 'Jump to Skills', href: '#skills' }],
      followUps: ['How does RUNSA prevent duplicate votes?', 'Does he know Docker & DevOps?'],
    },
  },
  {
    id: 'devops_tools',
    phrases: ['devops', 'deployment', 'cloud hosting', 'ci/cd', 'version control', 'payments', 'third party'],
    keywords: ['docker', 'vercel', 'railway', 'netlify', 'git', 'github', 'postman', 'stripe', 'resend', 'deploy', 'cloud'],
    reply: {
      text: "For deployment, tooling & SaaS infrastructure, Enoch uses:\n• Deployment & Containers: Docker, Vercel, Railway, Netlify\n• Workflow & Testing: Git, GitHub, Postman, VS Code, Chrome DevTools\n• Third-Party Integrations: Stripe billing, Clerk authentication, Cloudinary media, Resend email, and GitHub Octokit.",
      emotion: 'happy',
      actions: [{ label: 'View Skills', href: '#skills' }],
      followUps: ['What is his full tech stack?', 'Is he available for remote work?'],
    },
  },
  {
    id: 'full_stack_overview',
    phrases: ['tech stack', 'technical skills', 'what skills', 'programming languages', 'what does he know', 'tools he uses'],
    keywords: ['stack', 'skills', 'skill', 'technologies', 'languages', 'frameworks', 'typescript', 'javascript'],
    reply: {
      text: "Enoch's full-stack toolkit:\n• Frontend: TypeScript, JavaScript (ES6+), React.js, Next.js 14 (App Router), Tailwind CSS, shadcn/ui, GSAP\n• State & Fetching: Zustand, React Query, Axios (JWT interceptors)\n• Backend & DB: Node.js, Express.js, PostgreSQL, Prisma ORM, Supabase, Firebase, Redis, BullMQ + Upstash, JWT/RBAC/Zod\n• AI & SaaS: Anthropic Claude API, Clerk, Stripe, Cloudinary, Resend\n• DevOps: Git, GitHub, Docker, Vercel, Railway, Netlify.",
      emotion: 'happy',
      actions: [{ label: 'See Skills Section', href: '#skills' }],
      followUps: ['What AI apps has he built?', 'What backend stack does he use?'],
    },
  },
  {
    id: 'experience_siwes',
    phrases: ['work experience', 'job history', 'internship', 'ict support', 'christopher university', 'siwes'],
    keywords: ['experience', 'intern', 'siwes', 'christopher', 'support', 'worked', 'job', 'career'],
    reply: {
      text: "Enoch's experience includes:\n• Backend Lead — RUNSA Digital Voting System (2025–2026, Redeemer's University): Led backend architecture & built the Next.js 14 frontend for the election platform adopted by the university in 2026.\n• Solo SaaS Product Builder (2025–Present): Shipped RepoPilot, SocioBud, and BOBO AI.\n• Internship Trainee (SIWES), ICT Support — Christopher University, Mowe, Ogun State (May – Oct 2025): Verified and uploaded student results onto the university backend portal, resolved student/staff login & profile issues, and diagnosed hardware/software faults.",
      emotion: 'happy',
      actions: [{ label: 'View Experience', href: '#experience' }],
      followUps: ['Tell me about his education', 'What certifications does he have?'],
    },
  },
  {
    id: 'education',
    phrases: ['computer science', 'university', 'degree', 'graduation', 'relevant modules', 'coursework', 'school'],
    keywords: ['education', 'bsc', 'degree', 'redeemer', 'redeemers', 'ede', 'osun', 'graduate', 'graduating', 'study'],
    reply: {
      text: "Enoch is graduating with a BSc in Computer Science (Class of 2026) from Redeemer's University, Ede, Osun State, Nigeria.\n• Relevant Modules: Data Structures & Algorithms, Software Engineering, Database Systems, Human-Computer Interaction (HCI), and Computer Networks.",
      emotion: 'happy',
      actions: [{ label: 'Education Section', href: '#experience' }],
      followUps: ['What certifications does he have?', 'Tell me about RUNSA Voting'],
    },
  },
  {
    id: 'certifications',
    phrases: ['certifications', 'certificates', 'google ai', 'meta front-end', 'anthropic certificate', 'courses'],
    keywords: ['cert', 'certs', 'certificate', 'certification', 'coursera', 'meta', 'google'],
    reply: {
      text: "Enoch holds 4 verified industry certifications:\n1. Anthropic Claude AI Certificate — Anthropic\n2. Google AI Professional Certificate & Google AI Essentials (+ 3 short AI courses: Research & Insights, Brainstorming & Planning, App Building) — Coursera / Google\n3. Meta Front-End Developer Certificate — Coursera / Meta\n4. Programming with JavaScript — Coursera / Meta",
      emotion: 'happy',
      actions: [
        { label: 'View Credentials', href: '#experience' },
        { label: 'Download 2026 CV', href: '/Enoch_Agboola_CV_2026.pdf', download: true },
      ],
      followUps: ['What AI apps has he built?', 'How can I contact him?'],
    },
  },
  {
    id: 'availability_remote',
    phrases: [
      'available for work',
      'remote work',
      'open to work',
      'timezone',
      'where is he based',
      'where does he live',
      'looking for',
      'role types',
    ],
    keywords: ['available', 'availability', 'remote', 'location', 'nigeria', 'lagos', 'wat', 'utc', 'freelance', 'contract', 'full-time', 'fulltime'],
    reply: {
      text: "Enoch is based in Nigeria (WAT, UTC+1) and is actively available for:\n• Remote internships\n• Freelance web & AI app contracts\n• Junior Full-Stack or Frontend Developer roles worldwide\n\nHe typically responds within 24 hours and is comfortable collaborating asynchronously across EU, UK, and US timezones.",
      emotion: 'happy',
      actions: [
        { label: 'Book a 30m Call', href: 'https://calendly.com/enochbobo28/30min', external: true },
        { label: 'Contact Section', href: '#contact' },
      ],
      followUps: ['How can I contact him?', 'What are his freelance rates?'],
    },
  },
  {
    id: 'rates_pricing',
    phrases: ['how much', 'freelance rates', 'hourly rate', 'pricing', 'salary', 'budget', 'cost to build'],
    keywords: ['rate', 'rates', 'price', 'pricing', 'cost', 'budget', 'salary', 'quote', 'pay'],
    reply: {
      text: "For freelance projects, Enoch scopes pricing flexibly (fixed-milestone or contract rate) depending on complexity—whether it's a fast landing page, a full-stack Next.js/PostgreSQL app, or an AI Claude API integration. For internships and junior roles, he's open to discussing standard compensation packages.\n\nShare your project scope or role details via the Contact modal or book a quick 30-min call!",
      emotion: 'happy',
      actions: [
        { label: 'Open Contact Section', href: '#contact' },
        { label: 'Book a 30m Call', href: 'https://calendly.com/enochbobo28/30min', external: true },
      ],
      followUps: ['How can I contact him?', 'What AI apps has he built?'],
    },
  },
  {
    id: 'contact_cv',
    phrases: ['how to contact', 'contact him', 'reach him', 'email address', 'phone number', 'download cv', 'view resume', 'schedule a call'],
    keywords: ['contact', 'email', 'mail', 'phone', 'whatsapp', 'linkedin', 'twitter', 'calendly', 'call', 'cv', 'resume', 'pdf'],
    reply: {
      text: "You can reach Agboola Enoch directly through any of these channels (usually replies within 24 hours):\n• Email: enochbobo28@gmail.com\n• Phone / WhatsApp: +234 905 254 8681\n• GitHub: github.com/ITZBOBO\n• LinkedIn: linkedin.com/in/enoch-agboola-239aa1293\n• Calendly: 30-min intro call available below!",
      emotion: 'happy',
      actions: [
        { label: 'Download 2026 CV', href: '/Enoch_Agboola_CV_2026.pdf', download: true },
        { label: 'Email Enoch', href: 'mailto:enochbobo28@gmail.com', external: true },
        { label: 'Book a Call', href: 'https://calendly.com/enochbobo28/30min', external: true },
      ],
      followUps: ['Is he available for remote work?', 'Why should we hire him?'],
    },
  },
  {
    id: 'about_this_site',
    phrases: ['this portfolio', 'this website', 'how was this built', 'built this site', 'made this site'],
    keywords: ['website', 'site', 'gallery', 'terminal'],
    reply: {
      text: "This portfolio was engineered with Vite, React 18, TypeScript, Tailwind CSS, and GSAP (ScrollTrigger, Flip, SplitText, and ScrambleText for the Visual Gallery), plus an interactive developer terminal (in the About section), live GitHub commit stats, live visit tracking, and yours truly—Bobo's AI!",
      emotion: 'happy',
      actions: [
        { label: 'Visual Gallery', href: '#gallery' },
        { label: 'About & Terminal', href: '#about' },
      ],
      followUps: ['What is his tech stack?', 'What AI apps has he built?'],
    },
  },
  {
    id: 'hobbies_personality',
    phrases: ['outside coding', 'free time', 'hobbies', 'fun fact', 'what else does he do'],
    keywords: ['hobby', 'hobbies', 'video', 'editing', 'content', 'creator', 'creative', 'fun'],
    reply: {
      text: "Beyond full-stack engineering, Enoch is into video editing, content creation, UI design systems, and pitching new business & product concepts—bringing a builder's eye for both engineering and visual storytelling.",
      emotion: 'happy',
      actions: [{ label: 'See Visual Gallery', href: '#gallery' }],
      followUps: ['Who is Agboola Enoch?', 'What AI apps has he built?'],
    },
  },
  {
    id: 'thanks_bye',
    phrases: ['thank you', 'thanks a lot', 'appreciate it', 'see you', 'good job', 'nice work', 'cool pet'],
    keywords: ['thanks', 'thank', 'thx', 'bye', 'goodbye', 'awesome', 'cool', 'cute', 'nice', 'great'],
    reply: {
      text: "You're very welcome! Glad I could help. Feel free to grab Enoch's 2026 CV or drop him a message anytime—I'll be right here waving if you need anything else!",
      emotion: 'wave',
      actions: [
        { label: 'Download CV', href: '/Enoch_Agboola_CV_2026.pdf', download: true },
        { label: 'Get in Touch', href: '#contact' },
      ],
    },
  },
];

// Contextual follow-up triggers ("tell me more", "what stack?", "is it live?")
const FOLLOW_UP_MAP: Record<string, BoboReply> = {
  runsa: {
    topicId: 'runsa_security',
    text: "Diving deeper into RUNSA Voting: Enoch designed the PostgreSQL schema with one-vote-per-position constraints, SHA-256 vote hashing, Redis token blacklisting, and a tamper-evident hash-chain audit log supporting Voter, Admin, Super Admin, and Independent Auditor roles. The Next.js 14 frontend is live on Vercel!",
    emotion: 'happy',
    actions: [
      { label: 'Open Live Portal', href: 'https://voting-frontend-cyan-nine.vercel.app/login', external: true },
    ],
    followUps: ['Tell me about RepoPilot', 'What backend stack does he use?'],
  },
  repopilot: {
    topicId: 'repopilot',
    text: "More on RepoPilot: it integrates directly with GitHub via Octokit OAuth so developers don't just get text suggestions—they can inspect AI-generated code in a built-in code editor and schedule real commits automatically, backed by Supabase and Stripe billing ($9/mo or $49 lifetime).",
    emotion: 'happy',
    actions: [
      { label: 'View RepoPilot Repo', href: 'https://github.com/ITZBOBO/RepoPilot', external: true },
    ],
    followUps: ['Tell me about SocioBud', 'Tell me about BOBO AI'],
  },
  sociobud: {
    topicId: 'sociobud',
    text: "More on SocioBud: scheduled social posts run reliably through BullMQ queues on Upstash Redis, authentication is handled via Clerk, media via Cloudinary, payments via Stripe, and the Claude API assistant reads brand context & analytics data to draft higher-performing posts across a 26-screen Design System v1.0.",
    emotion: 'happy',
    actions: [
      { label: 'View SocioBud Repo', href: 'https://github.com/ITZBOBO/sociobud', external: true },
    ],
    followUps: ['Tell me about BOBO AI', 'What is his tech stack?'],
  },
  bobo_ai: {
    topicId: 'bobo_ai',
    text: "More on BOBO AI: instead of starting disconnected chats, it maintains specialized contexts (research, coding, career, productivity) inside one continuous thread and extracts memories after conversations with confidence scoring—built with Claude API, Node.js, TypeScript, and Docker.",
    emotion: 'happy',
    actions: [{ label: 'Request Walkthrough', href: '#contact' }],
    followUps: ['How can I contact him?', 'What certifications does he have?'],
  },
};

function scoreKnowledgeEntry(normalized: string, tokens: Set<string>, entry: KnowledgeEntry): number {
  let score = 0;

  for (const phrase of entry.phrases) {
    if (normalized.includes(phrase)) {
      score += 6;
    }
  }

  for (const kw of entry.keywords) {
    if (tokens.has(kw)) {
      score += 3;
    } else if (kw.length >= 4 && normalized.includes(kw)) {
      score += 1.8;
    }
  }

  return score;
}

/**
 * Generates an accurate, grounded answer from Enoch's 2026 CV & portfolio.
 * Uses weighted intent scoring + multi-turn follow-up context, and optionally
 * delegates to VITE_BOBO_AI_ENDPOINT (e.g., a live Claude API route) if configured.
 */
export async function askBoboAI(
  rawQuestion: string,
  lastTopicId?: string | null
): Promise<BoboReply> {
  const question = rawQuestion.trim();
  if (!question) {
    return {
      topicId: 'greeting',
      text: "Hey! Ask me anything about Agboola Enoch—his projects, tech stack, education, certifications, or how to hire him.",
      emotion: 'wave',
      followUps: INITIAL_SUGGESTIONS.slice(0, 3),
    };
  }

  // Optional live LLM proxy endpoint (e.g. serverless Anthropic Claude API route)
  if (AI_ENDPOINT) {
    try {
      const res = await fetch(AI_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: question, lastTopicId }),
        signal: AbortSignal.timeout(8000),
      });
      if (res.ok) {
        const data = await res.json();
        if (typeof data.reply === 'string' && data.reply.trim()) {
          return {
            topicId: lastTopicId || 'live_ai',
            text: data.reply.trim(),
            emotion: 'happy',
          };
        }
      }
    } catch {
      // Gracefully fall back to the trained built-in knowledge engine
    }
  }

  const normalized = question
    .toLowerCase()
    .replace(/[^\w\s$.-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // Check if user is asking a short contextual follow-up ("tell me more", "link?", "details")
  if (
    lastTopicId &&
    FOLLOW_UP_MAP[lastTopicId] &&
    /^(tell me more|more|more details|details|explain more|how does it work|link|show me|elaborate|go deeper)\b/.test(
      normalized
    )
  ) {
    return FOLLOW_UP_MAP[lastTopicId];
  }

  const tokens = new Set(normalized.split(' ').filter(Boolean));

  let bestEntry: KnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of KNOWLEDGE_BASE) {
    const score = scoreKnowledgeEntry(normalized, tokens, entry);
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore >= 2.5) {
    return {
      topicId: bestEntry.id,
      ...bestEntry.reply,
    };
  }

  // Helpful, smart fallback that guides the visitor without making anything up
  return {
    topicId: 'fallback',
    text: "I'm trained specifically on Agboola Enoch's portfolio and 2026 CV, so I might not know that outside topic—but I can answer almost anything about:\n• His flagship builds (RepoPilot, RUNSA Digital Voting System, SocioBud, BOBO AI)\n• His full-stack & AI toolkit (Next.js 14, TypeScript, Node.js, PostgreSQL, Prisma, Claude API)\n• His BSc Computer Science (2026), SIWES experience & Anthropic/Google/Meta certifications\n• Remote availability, freelance inquiries, CV download, or booking a call!",
    emotion: 'think',
    actions: [
      { label: 'View Projects', href: '#projects' },
      { label: 'Download 2026 CV', href: '/Enoch_Agboola_CV_2026.pdf', download: true },
    ],
    followUps: ['Why should we hire him?', 'What AI apps has he built?', 'How can I contact him?'],
  };
}
