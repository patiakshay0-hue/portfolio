import { motion } from 'framer-motion';
import { skillCategories } from '../data/skills';

const levelTone = {
  Expert: 'bg-emerald-400/15 text-emerald-300 border-emerald-400/30',
  Advanced: 'bg-secondary/15 text-secondary border-secondary/30',
  Intermediate: 'bg-amber-400/15 text-amber-300 border-amber-400/30',
};

export default function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="section-label">Toolkit</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text">
            Skills & technologies
          </h2>
          <p className="mt-4 text-text-secondary text-lg">
            The stack I reach for when building intelligent systems and shipping
            data products.
          </p>
        </motion.div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((cat, i) => {
            const CatIcon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                whileHover={{ y: -4 }}
                className="group glass-card p-6 hover:border-secondary/40 transition-colors relative overflow-hidden"
              >
                <div className="absolute -top-16 -right-16 h-32 w-32 rounded-full bg-secondary/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="flex items-center gap-3 mb-5">
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-secondary/30 to-primary/20 text-secondary">
                    <CatIcon size={20} />
                  </div>
                  <h3 className="text-lg font-semibold">{cat.title}</h3>
                </div>

                <ul className="flex flex-col gap-2">
                  {cat.skills.map((s) => {
                    const Icon = s.icon;
                    return (
                      <li
                        key={s.name}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors"
                      >
                        <Icon className="text-secondary shrink-0" size={18} />
                        <span className="text-sm text-text-secondary">
                          {s.name}
                        </span>
                        <span
                          className={`ml-auto text-[10px] px-2 py-0.5 rounded border ${
                            levelTone[s.level] || levelTone.Advanced
                          }`}
                        >
                          {s.level}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
