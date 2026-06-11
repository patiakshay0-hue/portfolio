import {
  HiOutlineSparkles,
  HiOutlineChartBar,
  HiOutlineCpuChip,
  HiOutlineCircleStack,
  HiOutlineCommandLine,
  HiOutlineCube,
} from 'react-icons/hi2';

export const projects = [
  {
    title: 'Agentic AI Framework',
    description:
      'Autonomous multi-agent system capable of multi-step reasoning and tool use. Built around LLM orchestration with planner/executor patterns for end-to-end task automation.',
    tags: ['Python', 'LLMs', 'LangChain', 'FastAPI'],
    icon: HiOutlineSparkles,
    accent: 'from-cyan-400 to-blue-500',
    github: '#',
    demo: '#',
    featured: true,
  },
  {
    title: 'DataForge AI',
    description:
      'Full-stack AI analytics platform with automated EDA, ML model training, PDF report export, and a "Chat with Data" assistant powered by Claude.',
    tags: ['React', 'AI/ML', 'Claude', 'Analytics'],
    icon: HiOutlineCpuChip,
    accent: 'from-purple-400 to-pink-500',
    github: 'https://github.com/patiakshay0-hue/DATAFORGE_AI',
    demo: 'https://dataforge-ai-six.vercel.app',
    featured: true,
  },
  {
    title: 'Data Analytics Dashboard',
    description:
      'Real-time analytics platform surfacing trends, anomalies, and predictive forecasts. Interactive Plotly visualizations on a Postgres-backed React frontend.',
    tags: ['Plotly', 'PostgreSQL', 'React', 'FastAPI'],
    icon: HiOutlineChartBar,
    accent: 'from-emerald-400 to-cyan-500',
    github: '#',
    demo: '#',
  },
  {
    title: 'StudySphere',
    description:
      'Smart MCA study assistant built on RAG and generative AI. FastAPI + React stack with user accounts, an AI-credit system, and Razorpay payment integration.',
    tags: ['RAG', 'FastAPI', 'React', 'Razorpay'],
    icon: HiOutlineCommandLine,
    accent: 'from-amber-400 to-orange-500',
    github: 'https://github.com/patiakshay0-hue/StudySphere',
    demo: 'https://studysphere-8301.onrender.com',
  },
  {
    title: 'WhatsApp Automation SaaS',
    description:
      'Full-stack platform for business messaging automation via WhatsApp Cloud API. Includes scheduling, templated flows, and engagement analytics.',
    tags: ['FastAPI', 'React', 'PostgreSQL', 'Redis'],
    icon: HiOutlineCircleStack,
    accent: 'from-green-400 to-emerald-500',
    github: '#',
    demo: '#',
  },
  {
    title: '3D Interactive Portfolio',
    description:
      'Experimental WebGL portfolio with Three.js-driven scenes — animated particles, depth, and camera-tracked interactions for an immersive showcase.',
    tags: ['Three.js', 'WebGL', 'React', 'GLSL'],
    icon: HiOutlineCube,
    accent: 'from-fuchsia-400 to-violet-500',
    github: '#',
    demo: '#',
  },
];
