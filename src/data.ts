import { Skill, Project, Education, Achievement, TimelineEvent } from './types';

export const personalInfo = {
  name: 'Veer Verma',
  title: 'GenAI & Full-Stack Developer',
  location: 'Meerut, India',
  email: 'veerverma828@gmail.com',
  phone: '+91 7983773466',
  github: 'https://github.com/veerverma828',
  linkedin: 'https://www.linkedin.com/in/veer-verma',
  summary: 'Computer Science graduate making artificial intelligence practical and easy to use. I build modern full-stack web apps and smart AI solutions that automate work and simplify daily tasks.',
  headline: 'Building modern web apps and smart AI solutions that solve real-world problems.',
};

export const skills: Skill[] = [
  {
    name: 'LLM APIs',
    techName: 'Generative AI / LLMs',
    category: 'genai',
    icon: 'Cpu',
    description: 'Integrating foundation models via OpenAI, Gemini, Anthropic, and open-source API endpoints.'
  },
  {
    name: 'Prompt Engineering',
    techName: 'Generative AI / LLMs',
    category: 'genai',
    icon: 'Sparkles',
    description: 'Designing system prompts, few-shot templates, and chain-of-thought instructions for high accuracy.'
  },
  {
    name: 'Function/Tool Calling',
    techName: 'Generative AI / LLMs',
    category: 'genai',
    icon: 'Code2',
    description: 'Enabling LLMs to invoke external software functions, query databases, and execute APIs.'
  },
  {
    name: 'RAG (Retrieval-Augmented Generation)',
    techName: 'Generative AI / LLMs',
    category: 'genai',
    icon: 'Search',
    description: 'Connecting AI to custom documents, PDFs, and knowledge bases for grounded, factual answers.'
  },
  {
    name: 'Embeddings',
    techName: 'Generative AI / LLMs',
    category: 'genai',
    icon: 'Layers',
    description: 'Generating vector representations of text for semantic similarity search and clustering.'
  },
  {
    name: 'ReAct Agents',
    techName: 'AI Agents',
    category: 'agents',
    icon: 'Brain',
    description: 'Implementing Reasoning + Acting iterative loops for autonomous multi-step problem solving.'
  },
  {
    name: 'MCP (Model Context Protocol)',
    techName: 'AI Agents',
    category: 'agents',
    icon: 'Server',
    description: 'Connecting AI models to external tools, local files, and enterprise databases via the open MCP standard.'
  },
  {
    name: 'Human-in-the-Loop',
    techName: 'AI Agents',
    category: 'agents',
    icon: 'UserCheck',
    description: 'Incorporating manual approval gates and user feedback checkpoints into autonomous agent workflows.'
  },
  {
    name: 'React',
    techName: 'AI Application Development',
    category: 'appdev',
    icon: 'Code2',
    description: 'Building responsive, component-driven user interfaces that put AI features in front of real users.'
  },
  {
    name: 'Tailwind CSS',
    techName: 'AI Application Development',
    category: 'appdev',
    icon: 'Wand2',
    description: 'Styling fast, consistent and accessible interfaces with utility classes and design tokens.'
  },
  {
    name: 'Python',
    techName: 'AI Application Development',
    category: 'appdev',
    icon: 'Terminal',
    description: 'Core programming language for building AI pipelines, agent frameworks, and backend data processing.'
  },
  {
    name: 'FastAPI',
    techName: 'AI Application Development',
    category: 'appdev',
    icon: 'Zap',
    description: 'Asynchronous Python web framework for AI REST APIs.'
  },
  {
    name: 'REST APIs & SSE',
    techName: 'AI Application Development',
    category: 'appdev',
    icon: 'Radio',
    description: 'Architecting RESTful endpoints and Server-Sent Events (SSE) for real-time live token streaming.'
  },
  {
    name: 'MERN Stack',
    techName: 'AI Application Development',
    category: 'appdev',
    icon: 'Laptop',
    description: 'Building modern responsive full-stack applications with MongoDB, Express, React, and Node.js.'
  },
  {
    name: 'Guardrails',
    techName: 'AI Agents',
    category: 'agents',
    icon: 'Shield',
    description: 'Enforcing strict safety boundaries, topic restrictions, and policy compliance on model outputs.'
  }
];

export const projects: Project[] = [
  {
    id: 'querywise',
    title: 'Querywise - AI Research Agent',
    category: 'AI Systems',
    description: 'A local-first agentic RAG assistant that answers from your documents and the live web, shows its work step by step, and asks for your approval before it acts.',
    githubUrl: 'https://github.com/veerverma828/AI-Assistant-Querywise',
    tags: ['Agentic RAG', 'Ollama', 'FastAPI', 'React', 'ChromaDB', 'SSE Streaming'],
    keyHighlights: [
      'Document Q&A with sources over PDFs and text files',
      'ReAct-style agent with 6 tools, including document and web search',
      'Live step-by-step agent trace streamed over Server-Sent Events',
      'Human-in-the-loop approval before saving reports',
      'Runs fully local: Qwen 2.5 7B and embeddings via Ollama, vectors in ChromaDB'
    ],
    image: '/projects/querywise.webp',
    imageSize: [900, 569],
    imagePlaceholder: 'querywise'
  },
  {
    id: 'nova-share',
    title: 'Nova Share - A File Sharing Platform',
    category: 'Utility',
    description: 'A peer-to-peer file sharing app that sends files directly between devices over an encrypted WebRTC connection.',
    liveUrl: 'https://veerverma828.github.io/novashare/',
    githubUrl: 'https://github.com/veerverma828/novashare',
    tags: ['React', 'WebRTC', 'PeerJS', 'Capacitor'],
    keyHighlights: [
      'Direct device-to-device transfer, no size limits',
      'Room code and QR pairing',
      'Files, whole folders and text notes',
      'Chat, clipboard sharing and transfer history',
      'Web app and Android app from one codebase'
    ],
    image: '/projects/novashare.webp',
    imageSize: [900, 563],
    imagePlaceholder: 'nova-share'
  },
  {
    id: 'resume-maker',
    title: 'ResumeCraft - A Resume Maker',
    category: 'AI Systems',
    description: 'A visual resume builder with live preview, multiple templates, a rule-based ATS score and PDF export.',
    liveUrl: 'https://veerverma828.github.io/Resume-Maker/',
    githubUrl: 'https://github.com/veerverma828/Resume-Maker',
    tags: ['React', 'ATS Scoring', 'PDF Export', 'Express'],
    keyHighlights: [
      'Form editor with live side-by-side preview',
      'ATS score with section-wise feedback',
      'Multiple resume templates and style controls',
      'Print-ready PDF export',
      'Mobile-friendly editable workspace'
    ],
    image: '/projects/resumecraft.webp',
    imageSize: [900, 527],
    imagePlaceholder: 'resume-builder'
  },
  {
    id: 'doc-booking',
    title: 'Doctor Appointment Booking System',
    category: 'AI Systems',
    description: 'A doctor appointment booking platform with separate patient, doctor and admin roles.',
    liveUrl: 'https://myproject-sljk.onrender.com',
    liveNote: 'Free hosting: first load takes about 20 seconds.',
    githubUrl: 'https://github.com/veerverma828/DocBook',
    tags: ['MERN Stack', 'MongoDB', 'Express', 'React', 'Node.js', 'JWT Auth'],
    keyHighlights: [
      'Patient, doctor and admin dashboards',
      'Admin approval for doctor applications',
      'Slot availability check before booking',
      'Appointment status updates with in-app notifications',
      'Doctor profile management'
    ],
    image: '/projects/docbook.webp',
    imageSize: [900, 563],
    imagePlaceholder: 'doctor-booking'
  },
  {
    id: 'media-streamer',
    title: 'Media Discovery and Streaming Platform',
    category: 'AI Systems',
    description: 'A full-stack movie and series discovery app with search, episode navigation and continue-watching.',
    liveUrl: 'https://torrent-gamma.vercel.app',
    githubUrl: 'https://github.com/veerverma828/Media-discovery-streaming-platform',
    tags: ['React', 'Node.js', 'Express', 'Cinemeta API', 'Trakt Sync'],
    keyHighlights: [
      'Trending and genre rows with a featured carousel',
      'One search box for movies and series',
      'Season and episode navigation with ratings',
      'Continue watching and Trakt sync',
      'Responsive desktop and phone layouts'
    ],
    image: '/projects/media.webp',
    imageSize: [900, 511],
    imagePlaceholder: 'movie-discovery'
  },
  {
    id: 'aggrify',
    title: 'Aggrify - Grocery Price Comparison',
    description: 'Scrapes grocery prices from 5 quick-commerce stores at once, streams results as they arrive, and includes a Gemini shopping assistant.',
    githubUrl: 'https://github.com/veerverma828/Aggrify',
    tags: ['React', 'Express', 'Playwright', 'Gemini', 'SSE Streaming'],
    keyHighlights: [
      '5 stores scraped concurrently: Blinkit, Zepto, Instamart, JioMart, Flipkart',
      'Results stream to the UI over Server-Sent Events',
      'Matches the same product across stores by name and unit',
      'Gemini assistant for basket optimization',
      'Flags discounts above 70% as suspicious'
    ],
    category: 'AI Systems',
    image: '/projects/aggrify.webp',
    imageSize: [900, 422],
    imagePlaceholder: 'aggrify'
  }
];

export const educationHistory: Education[] = [
  {
    degree: 'B.Tech CSE - Data Science & AI',
    institution: 'MIET, Meerut',
    duration: '2021 – 2025',
    grade: 'CGPA: 7.72',
    achievements: [
      'Specialized in Data Structures, Machine Learning, Natural Language Processing, Neural Networks, and Database Systems.',
      'Designed and deployed agentic systems and full-stack web applications during tech symposiums.'
    ]
  },
  {
    degree: 'Higher Secondary (12th)',
    short: '12th',
    institution: 'KL International School',
    duration: '2020 – 2021',
    grade: 'Percentage: 80.17%',
    achievements: ['Distinction in Computer Science, Mathematics, and Physics.', 'Science exhibition lead.']
  },
  {
    degree: 'Secondary School (10th)',
    short: '10th',
    institution: 'KL International School',
    duration: '2018 – 2019',
    grade: 'Percentage: 76%',
    achievements: ['Excelled in Science, Mathematics and Digital Literacy.']
  }
];

export const achievements: Achievement[] = [
  {
    title: '5-Day AI Agents: Intensive Vibe Coding Course',
    organization: 'Google × Kaggle',
    year: '2026',
    description: 'A hands-on Google intensive focused on Vibe Coding—creating smart AI assistants simply by describing goals in plain English. Learned to build AI helpers that use digital tools, remember context, work safely, and run reliably in production.',
    icon: 'Bot',
    issueDate: 'July 30, 2026',
    certificateImage: '/certificate.png',
    verificationUrl: 'https://www.kaggle.com/learn/certification/veerverma828/ai-agents',
    skills: [
      'Agent Basics',
      'AI Coding',
      'Prompting',
      'Architecture',
      'Context & Memory',
      'Integration',
      'Agent Skills'
    ],
    keyPoints: [
      'Built AI agents that use tools, keep context and handle multi-step tasks.',
      'Added safety guardrails and automated tests, using Python and Google AI Studio.'
    ]
  }
];

export const timelineEvents: TimelineEvent[] = [
  {
    year: '2021',
    title: 'B.Tech CSE(DS) Launch',
    subtitle: 'MIET, Meerut',
    description: 'Began B.Tech degree focusing on Data Science & AI foundations. Mastered C++, Data Structures, Algorithms, Linear Algebra, and SQL databases.',
    icon: 'BookOpen',
    type: 'academic'
  },
  {
    year: '2022',
    title: 'Full Stack & Web Architecture',
    subtitle: 'Client & Server Engineering',
    description: 'Built foundational web development expertise: JavaScript, React, HTML5/CSS3, Node.js, and responsive design systems.',
    icon: 'Layout',
    type: 'skill'
  },
  {
    year: '2023',
    title: 'Backend Systems & API Engineering',
    subtitle: 'Node, Express & MongoDB',
    description: 'Built backends with Express, JWT authentication, MongoDB schema validation pipelines, and RESTful API endpoints.',
    icon: 'Layers',
    type: 'skill'
  },
  {
    year: '2024',
    title: 'AWS Gen AI & IBM AI Credentials',
    subtitle: 'Generative AI Milestones',
    description: 'Earned AWS Gen AI Ideathon credentials and IBM AI certifications. Built full-stack AI-assisted systems and data platforms.',
    icon: 'Award',
    type: 'milestone'
  },
  {
    year: '2025',
    title: 'Graduation & Full-Stack + GenAI Career',
    subtitle: 'Full-Stack + GenAI Milestone',
    description: 'Graduated B.Tech CSE(DS) with 7.72 CGPA. Focused core specialization on GenAI and Full-Stack development—building multi-agent systems, RAG pipelines, and LLM integrations.',
    icon: 'CheckCircle',
    type: 'milestone'
  }
];

