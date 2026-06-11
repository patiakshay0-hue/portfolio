import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineLocationMarker,
} from 'react-icons/hi';
import {
  HiOutlineCheckCircle,
  HiOutlineExclamationTriangle,
  HiOutlinePaperAirplane,
} from 'react-icons/hi2';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { profile } from '../data/profile';

const FORM_ENDPOINT = `https://formsubmit.co/ajax/${profile.email}`;

function validate({ name, email, message }) {
  const errors = {};
  if (!name?.trim()) errors.name = 'Please enter your name';
  else if (name.trim().length < 2) errors.name = 'Name is too short';

  if (!email?.trim()) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
    errors.email = 'Please enter a valid email';

  if (!message?.trim()) errors.message = 'Please write a message';
  else if (message.trim().length < 10)
    errors.message = 'Message should be at least 10 characters';

  return errors;
}

function Field({ label, name, type = 'text', value, onChange, error, ...rest }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-text-secondary">{label}</span>
      {type === 'textarea' ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          className={`mt-1 w-full rounded-lg bg-white/5 border px-3 py-2.5 text-base sm:text-sm placeholder:text-white/30 focus:outline-none focus:bg-white/10 transition-colors resize-none ${
            error
              ? 'border-red-400/60 focus:border-red-400'
              : 'border-white/10 focus:border-secondary/60'
          }`}
          {...rest}
        />
      ) : (
        <input
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          className={`mt-1 w-full rounded-lg bg-white/5 border px-3 py-2.5 text-base sm:text-sm placeholder:text-white/30 focus:outline-none focus:bg-white/10 transition-colors ${
            error
              ? 'border-red-400/60 focus:border-red-400'
              : 'border-white/10 focus:border-secondary/60'
          }`}
          {...rest}
        />
      )}
      <AnimatePresence>
        {error && (
          <motion.span
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1 block text-[11px] text-red-300"
          >
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </label>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const v = validate(form);
    if (Object.keys(v).length > 0) {
      setErrors(v);
      return;
    }
    setStatus('submitting');
    setErrorMsg('');
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          _subject: `[Portfolio] Message from ${form.name.trim()}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || (data.success && data.success !== 'true' && data.success !== true)) {
        throw new Error(data.message || 'Failed to send');
      }
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err?.message ||
          'Could not send the message. Please try again or email me directly.'
      );
    }
  };

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8 sm:p-10 flex flex-col items-center text-center"
      >
        <div className="grid h-16 w-16 place-items-center rounded-full bg-emerald-400/15 text-emerald-300 mb-4">
          <HiOutlineCheckCircle size={36} />
        </div>
        <h3 className="text-2xl font-semibold">Message sent!</h3>
        <p className="mt-2 text-text-secondary max-w-sm">
          Thanks for reaching out — I&rsquo;ll get back to you within a day.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-6 text-sm text-secondary hover:underline"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form className="glass-card p-6 sm:p-8 space-y-4" onSubmit={onSubmit} noValidate>
      <div className="grid sm:grid-cols-2 gap-4">
        <Field
          label="Name"
          name="name"
          value={form.name}
          onChange={onChange}
          error={errors.name}
          placeholder="Your name"
          autoComplete="name"
          disabled={status === 'submitting'}
        />
        <Field
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={onChange}
          error={errors.email}
          placeholder="you@example.com"
          autoComplete="email"
          disabled={status === 'submitting'}
        />
      </div>
      <Field
        label="Message"
        name="message"
        type="textarea"
        value={form.message}
        onChange={onChange}
        error={errors.message}
        rows={5}
        placeholder="Tell me about your project, role, or idea..."
        disabled={status === 'submitting'}
      />

      <AnimatePresence>
        {status === 'error' && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-start gap-2 rounded-lg border border-red-400/30 bg-red-400/10 p-3 text-xs text-red-200"
          >
            <HiOutlineExclamationTriangle className="shrink-0 mt-0.5" size={16} />
            <div>
              <div className="font-medium">Couldn&rsquo;t send</div>
              <div className="opacity-80 mt-0.5">{errorMsg}</div>
              <a
                href={`mailto:${profile.email}`}
                className="mt-1 inline-block text-red-100 underline"
              >
                Email me directly instead
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="btn-primary w-full disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {status === 'submitting' ? (
          <>
            <svg
              className="animate-spin h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="3"
                className="opacity-25"
              />
              <path
                d="M4 12a8 8 0 018-8"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            Sending...
          </>
        ) : (
          <>
            Send message
            <HiOutlinePaperAirplane className="rotate-[-30deg]" />
          </>
        )}
      </button>

      <p className="text-[11px] text-text-secondary text-center">
        Messages route through FormSubmit. No spam — promise.
      </p>
    </form>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="section-padding relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-secondary/20 bg-gradient-to-br from-card-bg via-card-bg to-darker-bg p-8 sm:p-12"
        >
          <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-secondary/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />

          <div className="relative grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <span className="section-label">Contact</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text leading-tight">
                Let&rsquo;s build something intelligent.
              </h2>
              <p className="mt-5 text-text-secondary text-lg leading-relaxed">
                Open to internships, full-time ML/AI roles, freelance projects,
                and research collaborations. Drop me a line — I usually reply
                within a day.
              </p>

              <div className="mt-8 space-y-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-center gap-3 text-text-secondary hover:text-secondary transition-colors"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-secondary/10 text-secondary group-hover:bg-secondary/20 transition-colors">
                    <HiOutlineMail size={18} />
                  </span>
                  <span className="text-sm sm:text-base break-all">
                    {profile.email}
                  </span>
                </a>
                <a
                  href={`tel:${profile.phone.replace(/\s/g, '')}`}
                  className="group flex items-center gap-3 text-text-secondary hover:text-secondary transition-colors"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-secondary/10 text-secondary group-hover:bg-secondary/20 transition-colors">
                    <HiOutlinePhone size={18} />
                  </span>
                  <span className="text-sm sm:text-base">{profile.phone}</span>
                </a>
                <div className="flex items-center gap-3 text-text-secondary">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-secondary/10 text-secondary">
                    <HiOutlineLocationMarker size={18} />
                  </span>
                  <span className="text-sm sm:text-base">
                    {profile.location}
                  </span>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-3">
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
                <a
                  href={profile.socials.twitter}
                  aria-label="Twitter"
                  className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 text-text-secondary hover:text-secondary hover:border-secondary/50 hover:bg-white/5 transition-all"
                >
                  <FaTwitter size={18} />
                </a>
              </div>
            </div>

            <ContactForm />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
