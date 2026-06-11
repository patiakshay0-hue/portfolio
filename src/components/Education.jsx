import { motion } from 'framer-motion';
import { HiOutlineAcademicCap, HiOutlineBriefcase } from 'react-icons/hi2';
import { education, experience } from '../data/education';

function TimelineItem({ item, isExperience }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      className="relative pl-10"
    >
      <div className="absolute left-0 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-secondary to-primary text-dark-bg shadow-lg shadow-secondary/30">
        {isExperience ? (
          <HiOutlineBriefcase size={14} />
        ) : (
          <HiOutlineAcademicCap size={14} />
        )}
      </div>
      <div className="glass-card p-5 hover:border-secondary/40 transition-colors">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-lg font-semibold">
            {item.degree || item.role}
          </h3>
          <span className="text-xs text-secondary font-mono">
            {item.period}
          </span>
        </div>
        <div className="text-sm text-text-secondary mt-1">
          {item.school || item.company}
          {item.status && (
            <span className="ml-2 text-secondary font-medium">
              · {item.status}
            </span>
          )}
        </div>
        {(item.highlights || item.bullets) && (
          <ul className="mt-3 space-y-1.5">
            {(item.highlights || item.bullets).map((h) => (
              <li
                key={h}
                className="text-sm text-text-secondary flex gap-2 leading-relaxed"
              >
                <span className="text-secondary mt-1.5">▸</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  );
}

export default function Education() {
  return (
    <section id="education" className="section-padding relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="section-label">Journey</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text">
            Education & experience
          </h2>
          <p className="mt-4 text-text-secondary text-lg">
            The academic and professional path that shaped my engineering
            mindset.
          </p>
        </motion.div>

        <div className="mt-12 grid lg:grid-cols-2 gap-10">
          <div>
            <h3 className="text-sm font-mono uppercase tracking-widest text-secondary mb-6">
              Education
            </h3>
            <div className="relative space-y-6 before:absolute before:left-[13px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-secondary/40 before:to-transparent">
              {education.map((e) => (
                <TimelineItem key={e.degree} item={e} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-mono uppercase tracking-widest text-secondary mb-6">
              Experience
            </h3>
            <div className="relative space-y-6 before:absolute before:left-[13px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-secondary/40 before:to-transparent">
              {experience.map((e) => (
                <TimelineItem key={e.role} item={e} isExperience />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
