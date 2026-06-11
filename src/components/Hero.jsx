import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import {
  HiArrowDown,
  HiOutlineLocationMarker,
  HiOutlineMail,
  HiOutlineDownload,
} from 'react-icons/hi';
import {
  HiOutlineSparkles,
  HiOutlineAcademicCap,
} from 'react-icons/hi2';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { profile } from '../data/profile';

const profileImg = '/profile.jpg';
const roles = profile.roles;

function useRotatingRole() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % roles.length), 2400);
    return () => clearInterval(t);
  }, []);
  return roles[i];
}

export default function Hero() {
  const role = useRotatingRole();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-32 pb-20"
    >
      <div className="section-container w-full grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="order-2 lg:order-1"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/5 px-3 py-1 text-xs font-medium text-secondary mb-6">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-secondary opacity-60 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary" />
            </span>
            Available for opportunities · Mumbai
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.8rem] font-extrabold leading-[1.05] tracking-tight">
            Hi, I&rsquo;m{' '}
            <span className="gradient-text-accent">Akshay Patil</span>
            <span className="block mt-2 text-text-secondary text-2xl sm:text-3xl lg:text-4xl font-bold">
              I build{' '}
              <motion.span
                key={role}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-white"
              >
                {role.toLowerCase().includes('agentic')
                  ? 'agentic AI systems'
                  : role.toLowerCase().includes('analyst')
                  ? 'data products'
                  : 'ML systems'}
              </motion.span>
              .
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-text-secondary max-w-xl leading-relaxed">
            {profile.bio}
          </p>

          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-text-secondary">
            <span className="inline-flex items-center gap-2">
              <HiOutlineLocationMarker className="text-secondary" />
              {profile.location}
            </span>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 hover:text-secondary transition-colors"
            >
              <HiOutlineMail className="text-secondary" />
              {profile.email}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              View my work
              <HiArrowDown />
            </a>
            <a href={profile.resumeUrl} className="btn-secondary">
              <HiOutlineDownload />
              Resume
            </a>
          </div>

          <div className="mt-10 flex items-center gap-3">
            <a
              href={profile.socials.github}
              aria-label="GitHub"
              className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 text-text-secondary hover:text-secondary hover:border-secondary/50 hover:bg-white/5 transition-all"
            >
              <FaGithub size={18} />
            </a>
            <a
              href={profile.socials.linkedin}
              aria-label="LinkedIn"
              className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 text-text-secondary hover:text-secondary hover:border-secondary/50 hover:bg-white/5 transition-all"
            >
              <FaLinkedin size={18} />
            </a>
            <div className="ml-4 hidden sm:flex gap-6">
              {profile.stats.map((s) => (
                <div key={s.label}>
                  <div className="text-xl font-bold gradient-text-accent">
                    {s.value}
                  </div>
                  <div className="text-[11px] text-text-secondary uppercase tracking-wider">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 sm:hidden">
            {profile.stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-center"
              >
                <div className="text-lg font-bold gradient-text-accent">
                  {s.value}
                </div>
                <div className="mt-0.5 text-[10px] text-text-secondary uppercase tracking-wider leading-tight">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="order-1 lg:order-2 flex justify-center lg:justify-end"
        >
          <div className="relative w-[280px] sm:w-[340px] lg:w-[420px] aspect-square">
            <div className="absolute inset-0 rounded-full bg-gradient-conic from-secondary via-primary to-secondary blur-2xl opacity-50 animate-rotate-slow" />
            <div className="absolute inset-2 rounded-full bg-dark-bg" />
            <div className="absolute inset-4 rounded-full overflow-hidden border-2 border-secondary/40 shadow-[0_0_60px_-10px_rgba(0,212,255,0.5)]">
              <img
                src={profileImg}
                alt="Akshay Patil"
                loading="eager"
                className="h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const fallback = e.currentTarget.parentElement;
                  if (fallback && !fallback.querySelector('.avatar-fallback')) {
                    const el = document.createElement('div');
                    el.className =
                      'avatar-fallback h-full w-full grid place-items-center text-6xl font-bold';
                    el.style.background =
                      'linear-gradient(135deg, rgba(0,212,255,0.15), rgba(0,102,204,0.15))';
                    el.innerHTML =
                      '<span style="background: linear-gradient(135deg, #00d4ff, #0066cc); -webkit-background-clip: text; background-clip: text; color: transparent;">AP</span>';
                    fallback.appendChild(el);
                  }
                }}
              />
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-2 -left-2 sm:-left-6 glass-card px-3 sm:px-4 py-2.5 sm:py-3 flex items-center gap-2 sm:gap-3 shadow-xl"
            >
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-secondary/15 text-secondary">
                <HiOutlineSparkles size={18} />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-text-secondary">
                  Focus
                </div>
                <div className="text-sm font-semibold">Agentic AI</div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-2 -right-2 sm:-right-6 glass-card px-3 sm:px-4 py-2.5 sm:py-3 flex items-center gap-2 sm:gap-3 shadow-xl"
            >
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary/20 text-secondary">
                <HiOutlineAcademicCap size={18} />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-text-secondary">
                  B.Tech CGPA
                </div>
                <div className="text-sm font-semibold">9.78 / 10</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-text-secondary hover:text-secondary"
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        >
          <HiArrowDown size={22} />
        </motion.div>
      </a>
    </section>
  );
}
