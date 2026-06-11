import {
  SiPython,
  SiJavascript,
  SiReact,
  SiTensorflow,
  SiPytorch,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiFastapi,
  SiFlask,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiRedis,
  SiDocker,
  SiGit,
  SiHuggingface,
  SiOpenai,
} from 'react-icons/si';
import { FaJava, FaDatabase, FaBrain, FaChartLine } from 'react-icons/fa';

export const skillCategories = [
  {
    title: 'Languages',
    icon: SiPython,
    skills: [
      { name: 'Python', icon: SiPython, level: 'Expert' },
      { name: 'Java', icon: FaJava, level: 'Advanced' },
      { name: 'SQL', icon: FaDatabase, level: 'Advanced' },
      { name: 'JavaScript', icon: SiJavascript, level: 'Intermediate' },
    ],
  },
  {
    title: 'ML & AI',
    icon: FaBrain,
    skills: [
      { name: 'TensorFlow', icon: SiTensorflow, level: 'Advanced' },
      { name: 'PyTorch', icon: SiPytorch, level: 'Advanced' },
      { name: 'scikit-learn', icon: SiScikitlearn, level: 'Expert' },
      { name: 'HuggingFace', icon: SiHuggingface, level: 'Advanced' },
      { name: 'LLMs / OpenAI', icon: SiOpenai, level: 'Advanced' },
      { name: 'RAG', icon: FaBrain, level: 'Advanced' },
      { name: 'Vector Databases', icon: FaDatabase, level: 'Advanced' },
    ],
  },
  {
    title: 'Data Science',
    icon: FaChartLine,
    skills: [
      { name: 'Pandas', icon: SiPandas, level: 'Expert' },
      { name: 'NumPy', icon: SiNumpy, level: 'Expert' },
      { name: 'Statistical Modeling', icon: FaChartLine, level: 'Advanced' },
      { name: 'Feature Engineering', icon: FaBrain, level: 'Advanced' },
    ],
  },
  {
    title: 'Backend & Frameworks',
    icon: SiFastapi,
    skills: [
      { name: 'FastAPI', icon: SiFastapi, level: 'Advanced' },
      { name: 'Flask', icon: SiFlask, level: 'Advanced' },
      { name: 'React', icon: SiReact, level: 'Intermediate' },
      { name: 'Docker', icon: SiDocker, level: 'Intermediate' },
    ],
  },
  {
    title: 'Databases',
    icon: FaDatabase,
    skills: [
      { name: 'PostgreSQL', icon: SiPostgresql, level: 'Advanced' },
      { name: 'MySQL', icon: SiMysql, level: 'Advanced' },
      { name: 'MongoDB', icon: SiMongodb, level: 'Intermediate' },
      { name: 'Redis', icon: SiRedis, level: 'Intermediate' },
    ],
  },
  {
    title: 'Tools',
    icon: SiGit,
    skills: [
      { name: 'Git / GitHub', icon: SiGit, level: 'Advanced' },
      { name: 'Docker', icon: SiDocker, level: 'Intermediate' },
      { name: 'Linux / CLI', icon: SiPython, level: 'Advanced' },
    ],
  },
];

export const topSkills = [
  'Machine Learning',
  'Deep Learning',
  'Agentic AI',
  'RAG',
  'NLP & LLMs',
  'Data Analysis',
  'Python',
  'FastAPI',
  'PyTorch',
];
