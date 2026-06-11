import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { projects } from '../data/projects';

function getAllTags(items) {
  const set = new Set();
  items.forEach((p) => p.tags.forEach((t) => set.add(t)));
  return ['All', ...Array.from(set)];
}

export default function Projects() {
  const allTags = useMemo(() => getAllTags(projects), []);
  const [active, setActive] = useState('All');

  const filtered = useMemo(
    () =>
      active === 'All'
        ? projects
        : projects.filter((p) => p.tags.includes(active)),
    [active]
  );

  return (
    <section id="projects" className="section-padding relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-end justify-between gap-6 max-w-4xl"
        >
          <div>
            <span className="section-label">Work</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text">
              Featured projects
            </h2>
            <p className="mt-4 text-text-secondary text-lg max-w-2xl">
              A selection of recent work across agentic AI, ML, data analytics,
              and full-stack systems.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 flex flex-wrap gap-2">
          {allTags.map((t) => (
            <button
              key={t}
              onClick={() => setActive(t)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${
                active === t
                  ? 'bg-secondary text-dark-bg border-secondary shadow-lg shadow-secondary/20'
                  : 'border-white/10 text-text-secondary hover:text-secondary hover:border-secondary/40 hover:bg-white/5'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.article
                  key={p.title}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                  whileHover={{ y: -6 }}
                  className="group relative glass-card p-6 flex flex-col overflow-hidden hover:border-secondary/40 transition-colors"
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${p.accent} opacity-50 group-hover:opacity-100 transition-opacity`}
                  />
                  <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-secondary/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative">
                    <div
                      className={`grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${p.accent} text-white/95 mb-4 shadow-lg shadow-black/30 ring-1 ring-white/10`}
                    >
                      <Icon size={22} />
                    </div>

                    <h3 className="text-lg font-semibold group-hover:text-secondary transition-colors">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                      {p.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-text-secondary border border-white/5 font-mono"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center gap-2 pt-4 border-t border-white/5">
                      <a
                        href={p.github}
                        aria-label="GitHub"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-secondary transition-colors"
                      >
                        <FiGithub size={14} />
                        Code
                      </a>
                      <a
                        href={p.demo}
                        aria-label="Live demo"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-secondary transition-colors ml-auto"
                      >
                        Live demo
                        <FiExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
