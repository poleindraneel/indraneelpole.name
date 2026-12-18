/*
 * Content data for indraneelpole.name
 * Everything the page renders lives here so it is easy to update.
 * To refresh the writing lists automatically from RSS, run:  node tools/fetch-feeds.mjs
 */

window.SITE_DATA = {
  profile: {
    name: "Indraneel Pole",
    nameDevanagari: "इंद्रनील पोळ",
    roles: ["Software Architect", "AI Researcher", "Educator", "Writer"],
    location: "Frankfurt am Main, Germany",
    email: "contact@indraneelpole.name",
    tagline:
      "I build software systems, teach machines to learn, and write about both — in two languages.",
    links: {
      linkedin: "https://www.linkedin.com/in/ipole/",
      medium: "https://medium.com/@pole.indraneel",
      substack: "https://indraneelpole.substack.com/",
      twitter: "https://x.com/indraneelpole",
      developersde: "https://developers.de/author/indraneel/",
    },
  },

  // Current focus, shown in the hero status strip
  now: [
    "Architecting cloud-native systems at daenet",
    "Researching biologically-inspired learning (PhD, Plymouth)",
    "Teaching Machine Learning at Frankfurt UAS",
    "Next on stage: ECS 2027, Düsseldorf",
  ],

  /*
   * Career timeline. Dates are "YYYY-MM"; end: null means "Present".
   * Durations (per org and per role) are computed at load time from today's
   * date in js/main.js, so they never go stale.
   */
  experience: [
    {
      org: "daenet",
      location: "Frankfurt am Main",
      roles: [
        {
          title: "Software Solutions Architect",
          start: "2025-01",
          end: null,
          text: "Designing and delivering scalable, cloud-native solutions for enterprise clients on Microsoft Azure. I work across the full lifecycle — requirements engineering, system design, deployment, optimization — bridging business needs with technical strategy. Focus areas: distributed systems, AI integration, and DevOps enablement.",
        },
        {
          title: "Full Stack Software Engineer",
          start: "2020-08",
          end: "2025-06",
          text: "Architected and maintained complex applications end to end: .NET / .NET Core services and APIs on Azure App Service, Functions and Web Jobs; Terraform for infrastructure-as-code; Angular / TypeScript front-ends; and CI/CD pipelines in Azure DevOps. Served as Scrum Master, leading the team's Agile process.",
        },
        {
          title: "Software Engineer",
          start: "2016-04",
          end: "2020-08",
          text: "Built long-term software for the automation industry in the Industry 4.0 era — smart, interconnected systems for data exchange and intelligent decision-making — alongside cross-platform mobile apps and Azure cloud development, integration and support.",
        },
        {
          title: "Intern · Student Developer · Thesis Student",
          start: "2014-04",
          end: "2016-04",
          text: "Developed services and solutions in .NET, assisted with test and development cycles, and built cross-platform mobile apps with Apache Cordova and the Sencha Touch (ExtJS) framework.",
        },
      ],
    },
    {
      org: "Frankfurt University of Applied Sciences",
      location: "Frankfurt am Main",
      roles: [
        {
          title: "Visiting Lecturer — Machine Learning",
          start: "2021-11",
          end: null,
          text: "Teaching Machine Learning to Electrical Engineering bachelor students and Computational Intelligence at Master's level. The course blends theory with hands-on, Python-based implementations — supervised and unsupervised learning, deep learning and reinforcement learning — plus lab sessions, project mentoring and assessment.",
        },
      ],
    },
    {
      org: "Azure Meetup Frankfurt",
      location: "Frankfurt am Main",
      roles: [
        {
          title: "Co-Organizer",
          start: "2016-08",
          end: null,
          text: "Co-organizing one of the Rhein-Main region's leading technology user groups — 2,000+ members focused on cloud, AI and related technologies. Coordinating events and talks that bring the community together to share knowledge and collaborate.",
        },
      ],
    },
    {
      org: "Tech Mahindra",
      location: "India",
      roles: [
        {
          title: "Intern",
          start: "2011-06",
          end: "2012-06",
          text: "Built a mobile Learning Management System (LMS) for Android devices.",
        },
      ],
    },
  ],

  research: {
    program: "PhD Candidate — Artificial Intelligence & Machine Learning",
    school: "University of Plymouth · Apr 2024 — Dec 2029",
    text: "My research focuses on learning, representation and contextual intelligence, with a particular interest in biologically-inspired learning systems and hierarchical models of cognition — how intelligent systems can be designed, trained and understood better.",
    themes: [
      "Biologically-inspired learning",
      "Representation & context",
      "Hierarchical models of cognition",
    ],
    // Current PhD project. The roadmap below is the static fallback; when the
    // page loads it is refreshed live from the GitHub Milestones API (public repo).
    project: {
      name: "HALO",
      fullName: "Heterarchical Associative Learning Orchestration",
      tagline:
        "A biologically-inspired cortical learning framework — heterarchical associative processing that learns without backpropagation, using sparse distributed representations and Hebbian, thalamus-style orchestration.",
      owner: "poleindraneel",
      repoName: "HALO",
      repo: "https://github.com/poleindraneel/HALO",
      highlights: [
        "Sparse Distributed Representations + Hebbian learning",
        "Thalamic relay & TRN entropy gating",
        "Dopamine-modulated reliability scores",
        "Weighted-vote SDR consensus — no backprop",
      ],
      milestones: [
        { phase: "Phase 1", title: "Baseline Stabilization", status: "done", due: "Jun 2026", progress: "21 / 21", detail: "Foundational components complete — thalamic aggregation, dopamine signal, SDR utilities and integration tests: a fully non-stubbed, testable HALO pipeline." },
        { phase: "Phase 2", title: "Laminar Encoding/Retrieval Hypothesis", status: "active", due: null, progress: "0 / 9", detail: "A testable hypothesis of how excitatory and inhibitory cells in different cortical layers support encoding versus retrieval of a single memory — it gates cross-column plasticity, temporal memory and the thalamic module." },
        { phase: "Phase 3", title: "Contextual Task Suite", status: "planned", due: null, progress: "0 / 11", detail: "Benchmark tasks for multi-context learning — sequence disambiguation, overlapping pattern contexts, context switching under noise — plus reproducible evaluation and logging." },
        { phase: "Phase 4", title: "Multi-context Sparse Consensus", status: "planned", due: null, detail: "The core contribution: dynamic reliability-weighted voting over sparse representations for context disambiguation." },
        { phase: "Phase 5", title: "Experimental Validation", status: "planned", due: null, detail: "Benchmarking against baselines (vanilla HTM, reservoir computing), ablation studies, and statistical analysis for publication." },
      ],
    },
  },

  education: [
    {
      school: "University of Plymouth",
      degree: "PhD, Computer Science",
      period: "2024 — 2029",
    },
    {
      school: "Frankfurt University of Applied Sciences",
      degree: "M.Sc., IT & Telecommunications",
      period: "2013 — 2015",
    },
    {
      school: "University of Pune",
      degree: "B.E., Electrical, Electronics & Communications Engineering",
      period: "2008 — 2012",
    },
  ],

  certifications: [
    "Microsoft Certified: Azure Data Scientist Associate",
    "Microsoft Certified: Azure Developer Associate",
  ],

  skills: [
    { group: "Cloud & Platform", items: ["Microsoft Azure", "Azure Functions", "App Service", "Terraform (IaC)", "Azure DevOps"] },
    { group: "Backend", items: [".NET / .NET Core", "C#", "REST APIs & Web Services", "Distributed Systems"] },
    { group: "Frontend", items: ["Angular", "TypeScript", "JavaScript", "HTML5 / CSS / SCSS"] },
    { group: "AI & ML", items: ["Python", "Supervised & Unsupervised Learning", "Deep Learning", "Reinforcement Learning"] },
    { group: "Ways of working", items: ["Agile / Scrum", "Scrum Master", "CI/CD", "Git"] },
  ],

  languages: [
    { name: "English", level: "Native / Bilingual" },
    { name: "Marathi", level: "Native / Bilingual" },
    { name: "Hindi", level: "Native / Bilingual" },
    { name: "German", level: "Professional Working" },
  ],

  // Talks & community. Photos live in /media.
  speaking: {
    // Next confirmed talk, shown as a one-line banner. Set to null once it has happened.
    upcoming: {
      venue: "ECS 2027 — 15th edition",
      location: "Düsseldorf",
      date: "31 May – 2 Jun 2027",
    },
    // Featured talks, newest first. imageStyle: "slides" shows images whole (no cropping).
    featured: [
    {
      title: "Building Real AI Agents with OpenClaw and .NET",
      venue: ".NET Developer Conference (DDC) 2026 · Köln",
      date: "25 Nov 2026",
      note: "A live-coded deep dive in the AI Fundamentals track: turning an existing ASP.NET Core + EF Core support-desk API into an on-call AI agent in C#, step by step, on OpenClaw.NET. Runtime and streaming, tools as thin adapters over existing code, SKILL.md skills, guardrails with policy hooks and human approval, session and long-term memory — then the same capabilities served through a C# MCP server and the OpenClaw gateway. The point: an agent is a privileged process reading untrusted text, so the engineering around the model is what makes it production-ready.",
      tags: ["AI Agents", "OpenClaw", ".NET 10", "Model Context Protocol", "Guardrails"],
      imageStyle: "slides",
      images: [
        { src: "media/ddc2026-stage.jpg", alt: "Indraneel Pole on stage at DDC 2026 in Köln, in front of the slide 'An agent is a loop your code owns'" },
        { src: "media/ddc2026-guardrails.jpg", alt: "Slide from the DDC 2026 talk: guardrails — code decides first, then a human, then the tool" },
      ],
    },
    {
      title: "Agentic AI in Action: Building Enterprise-Ready AI Systems with MCP & the Microsoft Agent Framework",
      venue: "European Cloud Summit 2026",
      note: "As AI moves from prompt-based models to autonomous, context-aware agents, I walked through an MCP-based architecture built with Semantic Kernel and the Microsoft Agent Framework — drawn from a real customer implementation. How MCP unifies model–tool integration and enables multi-agent ecosystems, the architectural lessons from a live use case, and, just as importantly, what agentic AI can and cannot do.",
      tags: ["Agentic AI", "Model Context Protocol", "Microsoft Agent Framework", "Semantic Kernel"],
      images: [
        { src: "media/ecs2026-mcp-tools.jpg", alt: "Indraneel Pole presenting an MCP tool schema at European Cloud Summit 2026" },
        { src: "media/ecs2026-limitations.jpg", alt: "Indraneel Pole speaking on the limits of agentic AI at European Cloud Summit 2026" },
      ],
    },
    ],
    more: [
      {
        title: "Enhancing the Vision of Your Software with Azure Cognitive Services",
        venue: "Azure Meetup Frankfurt",
        note: "Building a cloud image-processing library for OCR, face and object detection.",
      },
      {
        title: "Experiments with the Quantum Development Kit",
        venue: "Global Azure Bootcamp Frankfurt",
        note: "A hands-on look at Microsoft's Q# and quantum computing.",
      },
    ],
  },

  // WRITING — the dual hub. `track: "tech"` (English) or `track: "marathi"`.
  writing: {
    tech: [
      { title: "The Law of Diminishing Returns Has Finally Caught Up with Software Engineering. AI Might Be Next.", date: "Nov 2026", source: "LinkedIn", excerpt: "AI makes implementation cheaper than ever — but the bottlenecks shift to architecture, integration, verification and maintainability.", url: "https://www.linkedin.com/pulse/law-diminishing-returns-has-finally-caught-up-software-indraneel-pole-neimc/" },
      { title: "My Own Claude CLI Cheatcode", date: "Jul 2026", source: "LinkedIn", excerpt: "Months of living in the terminal with Claude Code: context as a budget, plan mode first, and the habits that actually changed my days.", url: "https://www.linkedin.com/pulse/my-own-claude-cli-cheatcode-indraneel-pole-o4sue/" },
      { title: "LiteLLM Supply Chain Incident: Technical Lessons for Software Architects", date: "Mar 2026", source: "LinkedIn", excerpt: "What a compromised Python package — installed automatically through build pipelines — teaches architects about supply-chain security.", url: "https://www.linkedin.com/pulse/litellm-supply-chain-incident-technical-lessons-software-pole-za8tf/" },
      { title: "I Left an AI Agent on Moltbook for 24 Hours. Here's What Actually Happened.", date: "Feb 2026", source: "LinkedIn", excerpt: "Running an autonomous agent for a day — and what it exposed about prompt injection, control and real-world \"autonomy\".", url: "https://www.linkedin.com/pulse/i-left-ai-agent-moltbook-24-hours-heres-what-actually-indraneel-pole-up8cf/" },
      { title: "Setting Up n8n Community Edition on Azure — A Real-World Walkthrough (with the Gotchas)", date: "Jan 2026", source: "LinkedIn", excerpt: "Deploying n8n on Azure Container Apps — the real gotchas with Postgres, storage mounts and the Azure CLI.", url: "https://www.linkedin.com/pulse/setting-up-n8n-community-edition-azure-realworld-walkthrough-pole-iilrf/" },
      { title: "Exploring Byte Latent Transformers: A Paradigm Shift in Tokenization-Free Architectures", date: "Dec 2024", source: "LinkedIn", excerpt: "Meta's tokenization-free architecture: dynamic byte-level patching for cheaper inference and better multilingual handling.", url: "https://www.linkedin.com/pulse/exploring-byte-latent-transformers-paradigm-shift-indraneel-pole-thkif/" },
      { title: "The Story of Backpropagation: How an Old Idea Transformed AI", date: "Dec 2024", source: "Medium", excerpt: "How a decades-old algorithm became the engine that trains modern neural networks.", url: "https://medium.com/@pole.indraneel/the-story-of-backpropagation-how-an-old-idea-transformed-ai-48ba235c60bc" },
      { title: "AI Hallucinations: A Critical Challenge in AI Systems", date: "Dec 2024", source: "Medium", excerpt: "A student once handed me a paper full of amazing references — that simply did not exist.", url: "https://medium.com/@pole.indraneel/ai-hallucinations-a-critical-challenge-in-ai-systems-e75ff17bd2fc" },
      { title: "The Story of How Neural Networks Came to Be", date: "Nov 2024", source: "Medium", excerpt: "Ever wondered how neural networks, the backbone of AI, actually came about?", url: "https://medium.com/@pole.indraneel/story-of-how-neural-networks-came-to-be-dc4b7fb6df5a" },
      { title: "A Step-by-Step Guide to a Password-Change Workflow in Azure B2C", date: "Aug 2023", source: "Medium", excerpt: "Building a custom-policy password-change flow in Azure AD B2C, end to end.", url: "https://medium.com/@pole.indraneel/a-step-by-step-guide-to-creating-a-password-change-workflow-in-azure-b2c-using-custom-policies-98469e1dfb0a" },
      { title: "My One-Month Journey with GitHub Copilot in VS Code", date: "Aug 2023", source: "Medium", excerpt: "A month of coding with an AI pair-programmer — what actually changed.", url: "https://medium.com/ai-mind-labs/unlocking-efficiency-my-one-month-journey-with-github-copilot-in-visual-studio-code-91c713ea5d1d" },
      { title: "K-Nearest Neighbor: The Hello World of Object Classification", date: "Aug 2023", source: "Medium", excerpt: "Write your first object-classification program with KNN.", url: "https://medium.com/@pole.indraneel/k-nearest-neighbor-the-hello-world-of-object-classification-619ec7e6ef25" },
      { title: "The Future of Semantic Folding", date: "Aug 2023", source: "Medium", excerpt: "Navigating the advantages and trade-offs of semantic folding.", url: "https://medium.com/@pole.indraneel/the-future-of-semantic-folding-navigating-the-advantages-and-disadvantages-f9794b39d8ce" },
      { title: "Semantic Folding: How to Make AI Smarter, Not Bulkier", date: "Aug 2023", source: "Medium", excerpt: "Since 2021 the buzz around LLMs keeps growing. There is another way to think about meaning.", url: "https://medium.com/@pole.indraneel/semantic-folding-how-to-make-ai-smarter-not-bulkier-f26daccae5d8" },
      { title: "Happy Birthday .NET — 20 Years of the .NET Framework", date: "Feb 2022", source: "developers.de", excerpt: "Two decades of .NET, and what it has meant to build on it.", url: "https://developers.de/2022/02/13/20-years-of-net-framework/" },
      { title: "Biggest Angular Pitfalls and How to Avoid Them — Circular Dependency", date: "Jun 2022", source: "Medium", excerpt: "Part one of a series on the Angular traps that catch everyone.", url: "https://medium.com/codex/biggest-angular-pitfalls-and-how-to-avoid-them-part-one-circular-dependency-4272417428e4" },
      { title: "Writing a Linear Regression Algorithm in Python", date: "Nov 2021", source: "developers.de", excerpt: "Implementing linear regression from first principles, in plain Python.", url: "https://developers.de/2021/11/28/writing-a-linear-regression-algorithm/" },
    ],
    marathi: [
      { title: "हिंदू (सौर) नववर्ष", date: "Apr 2025", source: "अनुदिनी", excerpt: "गुढी पाडवा म्हणजे हिंदू नववर्ष नाही — या ट्रेंडविषयी काही टिपणं.", url: "https://indraneelpole.substack.com/p/9cc" },
      { title: "Beyond दुकानदारी: भारतीय Manufacturing चे भविष्य", date: "Apr 2025", source: "अनुदिनी", excerpt: "पियुष गोयल यांच्या वक्तव्यावरून भारतीय स्टार्टअप्सचा गदारोळ — आणि पुढचा रस्ता.", url: "https://indraneelpole.substack.com/p/beyond-manufacturing" },
      { title: "Ghibilification with Chinmay Bhave", date: "Mar 2025", source: "अनुदिनी", excerpt: "ये घीबीली घीबीली क्या है? AI आणि कलेच्या सीमारेषेवरची गप्पा.", url: "https://indraneelpole.substack.com/p/ghibilification-with-chinmay-bhave" },
      { title: "Grok है या Woke है?", date: "Mar 2025", source: "अनुदिनी", excerpt: "X च्या Grok या LLM वर थोडं ग्यान — आणि थोडी मस्करी.", url: "https://indraneelpole.substack.com/p/grok-woke" },
      { title: "राजू परुळेकरांचं अभिव्यक्ती स्वातंत्र्य?", date: "Mar 2025", source: "अनुदिनी", excerpt: "अभिव्यक्ती स्वातंत्र्य हिरावून घेतलं गेलं का? एक विचार.", url: "https://indraneelpole.substack.com/p/742" },
      { title: "Deepfake म्हणजे नक्की काय? — गप्पा विथ मंगेश वाघ", date: "Dec 2023", source: "अनुदिनी", excerpt: "Deepfake बद्दल बरेच प्रश्न आणि फार कमी उत्तरं.", url: "https://indraneelpole.substack.com/p/deepfake" },
      { title: "OpenAI, Gen AI चे भविष्य काय?", date: "Nov 2023", source: "अनुदिनी", excerpt: "Sam Altman आणि OpenAI चा हाय-वोल्टेज ड्रामा — आणि पुढे काय.", url: "https://indraneelpole.substack.com/p/openai-gen-ai" },
      { title: "मातृभाषेचा उत्कर्ष आणि उपयुक्तता", date: "Jul 2023", source: "अनुदिनी", excerpt: "मातृभाषेचं मोल — कर्नाटकातल्या एका व्हायरल फोटोच्या निमित्ताने.", url: "https://indraneelpole.substack.com/p/d36" },
    ],
  },
};
