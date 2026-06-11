import { FaGithub, FaLinkedin, FaTwitter, FaHeart } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { profile } from '../data/profile';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/5 bg-darker-bg/60 backdrop-blur-sm">
      <div className="section-container py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <div className="text-lg font-semibold">
            {profile.shortName}
            <span className="text-secondary">.</span>
          </div>
          <p className="text-sm text-text-secondary mt-1">
            &copy; {year} {profile.name}. Crafted with{' '}
            <FaHeart className="inline text-secondary -mt-1" size={12} /> &amp;
            React.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={profile.socials.github}
            aria-label="GitHub"
            className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-text-secondary hover:text-secondary hover:border-secondary/50 transition-colors"
          >
            <FaGithub size={16} />
          </a>
          <a
            href={profile.socials.linkedin}
            aria-label="LinkedIn"
            className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-text-secondary hover:text-secondary hover:border-secondary/50 transition-colors"
          >
            <FaLinkedin size={16} />
          </a>
          <a
            href={profile.socials.twitter}
            aria-label="Twitter"
            className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-text-secondary hover:text-secondary hover:border-secondary/50 transition-colors"
          >
            <FaTwitter size={16} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-text-secondary hover:text-secondary hover:border-secondary/50 transition-colors"
          >
            <HiOutlineMail size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
