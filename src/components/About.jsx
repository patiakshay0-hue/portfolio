import { motion } from 'framer-motion';
import {
  HiOutlineLightBulb,
  HiOutlineSparkles,
  HiOutlineAcademicCap,
} from 'react-icons/hi2';
import { topSkills } from '../data/skills';

const cards = [
  {
    icon: HiOutlineSparkles,
    title: 'Agentic AI Systems',
    text: 'Designing autonomous, LLM-driven agents that plan, reason, and execute multi-step workflows.',
  },
  {
    icon: HiOutlineLightBulb,
    title: 'ML & Data Engineering',
    text: 'End-to-end pipelines — from messy data to trained models, deployed and monitored.',
  },
  {
    icon: HiOutlineAcademicCap,
    title: 'Strong Foundation',
    text: '9.78 CGPA in B.Tech IT, TCS iON internship experience, now pursuing MCA with an AI focus.',
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="section-label">About</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text">
            Who I am, and what I build.
          </h2>
          <p className="mt-6 text-text-secondary text-lg leading-relaxed">
            I&rsquo;m an AI Developer based in Mumbai, specializing in Agentic
            AI, Retrieval-Augmented Generation (RAG), and Data Science. I blend
            strong fundamentals — statistics, algorithms, data structures — with
            hands-on experience building intelligent agents, AI-powered
            applications, and data-driven solutions that solve real business
            problems.
          </p>
          <p className="mt-4 text-text-secondary text-lg leading-relaxed">
            Currently pursuing my MCA at KJ Somaiya, after completing a B.Tech
            in Information Technology with a 9.78 CGPA. I&rsquo;m focused on
            agentic systems, LLM applications, and data-driven product work.
          </p>
        </motion.div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-6 hover:border-secondary/40 transition-colors"
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-secondary/30 to-primary/20 text-secondary mb-4">
                  <Icon size={24} />
                </div>
                <h3 className="text-lg font-semibold mb-2">{c.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {c.text}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 flex flex-wrap gap-2"
        >
          {topSkills.map((s) => (
            <span key={s} className="tag">
              {s}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
