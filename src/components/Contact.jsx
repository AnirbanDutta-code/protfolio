import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  personalInfo,
  githubInfo,
  socialLinks,
  linkdin,
} from "../data/portfolio";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const socialVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

// ─── Social Icons ────────────────────────────────────────────
const SocialIcon = ({ icon, className = "w-5 h-5" }) => {
  const icons = {
    github: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
      >
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
    linkedin: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
      >
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    twitter: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    dribbble: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
      >
        <path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4-.81zm-11.62-2.58c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12-.26-.585-.54-1.167-.832-1.74C7.17 11.775 2.206 11.71 1.756 11.7l-.004.312c0 2.633.998 5.037 2.634 6.855zm-2.42-8.955c.46.008 4.683.026 9.477-1.248-1.698-3.018-3.53-5.558-3.8-5.928-2.868 1.35-5.01 3.99-5.676 7.17zM9.6 2.052c.282.38 2.145 2.914 3.822 6 3.645-1.365 5.19-3.44 5.373-3.702-1.81-1.61-4.19-2.586-6.795-2.586-.825 0-1.63.1-2.4.29zm10.335 3.483c-.218.29-1.91 2.493-5.724 4.04.24.49.47.985.68 1.486.08.18.15.36.22.53 3.41-.43 6.8.26 7.14.33-.02-2.42-.88-4.64-2.31-6.38z" />
      </svg>
    ),
  };

  return icons[icon] || null;
};

// ─── Animated Send Icon ──────────────────────────────────────
function SendIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

// ─── Success Check Icon ──────────────────────────────────────
function CheckIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

// ─── Mail Icon ───────────────────────────────────────────────
function MailIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

// ─── Location Icon ───────────────────────────────────────────
function LocationIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

// ─── GitHub Icon ─────────────────────────────────────────────
function GitHubIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

// ─── LinkedIn Icon ───────────────────────────────────────────
function LinkedInIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export default function Contact() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.15,
    margin: "-60px",
  });

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [focusedField, setFocusedField] = useState(null);

  // Initialize EmailJS
  useEffect(() => {
    emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (
      !formState.name.trim() ||
      !formState.email.trim() ||
      !formState.message.trim()
    ) {
      return;
    }

    setStatus("sending");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formState.name,
          from_email: formState.email,
          message: formState.message,
          to_email: personalInfo.email,
        }
      );

      setStatus("success");
      setFormState({ name: "", email: "", message: "" });

      // Reset after 4 seconds
      setTimeout(() => setStatus("idle"), 4000);
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  const isFormValid =
    formState.name.trim() && formState.email.trim() && formState.message.trim();

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative section-padding overflow-hidden"
    >
      {/* Divider */}
      <div className="container-custom mb-0">
        <div className="section-divider" />
      </div>

      <div className="container-custom pt-24 md:pt-32">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          {/* ── Section Header ───────────────────────────────── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left column: Info */}
            <div className="lg:col-span-5">
              <motion.span
                variants={itemVariants}
                className="inline-flex items-center gap-2 mb-4 text-label-md uppercase tracking-widest text-surface-400 dark:text-surface-500"
              >
                <span className="accent-dot" />
                Contact
              </motion.span>

              <motion.h2
                variants={itemVariants}
                className="text-display-md md:text-display-lg lg:text-display-xl
                           text-surface-950 dark:text-surface-50 mb-5"
              >
                Let's create
                <br />
                something{" "}
                <span className="text-gradient-accent">beautiful</span>.
              </motion.h2>

              {/* ── Contact Info Cards ────────────────────────── */}
              <motion.div variants={itemVariants} className="space-y-4 mb-10">
                {/* Email */}
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="group flex items-center gap-4 p-4 rounded-xl
                             bg-white/50 dark:bg-surface-900/40
                             border border-surface-200/50 dark:border-surface-800/50
                             hover:border-primary-500/20 dark:hover:border-primary-400/15
                             shadow-elevated dark:shadow-glass-dark
                             hover:shadow-elevated-lg dark:hover:shadow-glass-dark-lg
                             transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                >
                  <div
                    className="flex items-center justify-center w-10 h-10 rounded-xl
                                bg-primary-500/8 dark:bg-primary-400/10
                                text-primary-600 dark:text-primary-400
                                group-hover:bg-primary-500/12 dark:group-hover:bg-primary-400/15
                                transition-colors duration-400"
                  >
                    <MailIcon className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="text-body-xs text-surface-400 dark:text-surface-500 mb-0.5">
                      Email
                    </div>
                    <div
                      className="text-body-md font-medium text-surface-800 dark:text-surface-200
                                  group-hover:text-primary-600 dark:group-hover:text-primary-400
                                  transition-colors duration-300"
                    >
                      {personalInfo.name}
                    </div>
                  </div>
                  <svg
                    className="w-4 h-4 ml-auto text-surface-300 dark:text-surface-600
                               group-hover:text-primary-500 dark:group-hover:text-primary-400
                               group-hover:translate-x-0.5 group-hover:-translate-y-0.5
                               transition-all duration-300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7 17L17 7M17 7H7M17 7v10"
                    />
                  </svg>
                </a>

                {/* Location */}
                <div
                  className="flex items-center gap-4 p-4 rounded-xl
                             bg-white/50 dark:bg-surface-900/40
                             border border-surface-200/50 dark:border-surface-800/50
                             shadow-elevated dark:shadow-glass-dark"
                >
                  <div
                    className="flex items-center justify-center w-10 h-10 rounded-xl
                                bg-surface-100 dark:bg-surface-800
                                text-surface-500 dark:text-surface-400"
                  >
                    <LocationIcon className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="text-body-xs text-surface-400 dark:text-surface-500 mb-0.5">
                      Location
                    </div>
                    <div className="text-body-md font-medium text-surface-800 dark:text-surface-200">
                      {personalInfo.location}
                    </div>
                  </div>
                </div>

                {/* Github */}
                <a
                  href={`https://github.com/${githubInfo.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-4 rounded-xl
                             bg-white/50 dark:bg-surface-900/40
                             border border-surface-200/50 dark:border-surface-800/50
                             hover:border-primary-500/20 dark:hover:border-primary-400/15
                             shadow-elevated dark:shadow-glass-dark
                             hover:shadow-elevated-lg dark:hover:shadow-glass-dark-lg
                             transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                >
                  <div
                    className="flex items-center justify-center w-10 h-10 rounded-xl
                                bg-primary-500/8 dark:bg-primary-400/10
                                text-primary-600 dark:text-primary-400
                                group-hover:bg-primary-500/12 dark:group-hover:bg-primary-400/15
                                transition-colors duration-400"
                  >
                    <GitHubIcon className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="text-body-xs text-surface-400 dark:text-surface-500 mb-0.5">
                      Github
                    </div>
                    <div
                      className="text-body-md font-medium text-surface-800 dark:text-surface-200
                                  group-hover:text-primary-600 dark:group-hover:text-primary-400
                                  transition-colors duration-300"
                    >
                      {githubInfo.name}
                    </div>
                  </div>
                  <svg
                    className="w-4 h-4 ml-auto text-surface-300 dark:text-surface-600
                               group-hover:text-primary-500 dark:group-hover:text-primary-400
                               group-hover:translate-x-0.5 group-hover:-translate-y-0.5
                               transition-all duration-300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7 17L17 7M17 7H7M17 7v10"
                    />
                  </svg>
                </a>

                {/* -------------------lnkdin------------------*/}
                <a
                  href={`${linkdin.link}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-4 rounded-xl
                             bg-white/50 dark:bg-surface-900/40
                             border border-surface-200/50 dark:border-surface-800/50
                             hover:border-primary-500/20 dark:hover:border-primary-400/15
                             shadow-elevated dark:shadow-glass-dark
                             hover:shadow-elevated-lg dark:hover:shadow-glass-dark-lg
                             transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                >
                  <div
                    className="flex items-center justify-center w-10 h-10 rounded-xl
                                bg-primary-500/8 dark:bg-primary-400/10
                                text-primary-600 dark:text-primary-400
                                group-hover:bg-primary-500/12 dark:group-hover:bg-primary-400/15
                                transition-colors duration-400"
                  >
                    <LinkedInIcon className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="text-body-xs text-surface-400 dark:text-surface-500 mb-0.5">
                      Linkdin
                    </div>
                    <div
                      className="text-body-md font-medium text-surface-800 dark:text-surface-200
                                  group-hover:text-primary-600 dark:group-hover:text-primary-400
                                  transition-colors duration-300"
                    >
                      {linkdin.name}
                    </div>
                  </div>
                  <svg
                    className="w-4 h-4 ml-auto text-surface-300 dark:text-surface-600
                               group-hover:text-primary-500 dark:group-hover:text-primary-400
                               group-hover:translate-x-0.5 group-hover:-translate-y-0.5
                               transition-all duration-300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7 17L17 7M17 7H7M17 7v10"
                    />
                  </svg>
                </a>
              </motion.div>
            </div>

            {/* ── Right column: Form ─────────────────────────── */}
            <div className="lg:col-span-7">
              <motion.div
                variants={itemVariants}
                className="relative rounded-2xl lg:rounded-3xl p-6 md:p-8 lg:p-10
                           bg-white/70 dark:bg-surface-900/50
                           border border-surface-200/60 dark:border-surface-800/60
                           shadow-elevated-lg dark:shadow-glass-dark-lg"
              >
                {/* Subtle background gradient */}
                <div
                  className="absolute inset-0 rounded-2xl lg:rounded-3xl opacity-40 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse at 70% 10%, rgba(79,125,243,0.04) 0%, transparent 50%)",
                  }}
                  aria-hidden="true"
                />

                <form
                  onSubmit={handleSubmit}
                  className="relative z-10 space-y-5"
                >
                  {/* Name */}
                  <div className="relative">
                    <label
                      htmlFor="contact-name"
                      className={`block text-body-sm font-medium mb-2 transition-colors duration-300 ${
                        focusedField === "name"
                          ? "text-primary-600 dark:text-primary-400"
                          : "text-surface-600 dark:text-surface-400"
                      }`}
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("name")}
                      onBlur={() => setFocusedField(null)}
                      placeholder="Your name"
                      required
                      autoComplete="name"
                      className="input-premium"
                    />
                  </div>

                  {/* Email */}
                  <div className="relative">
                    <label
                      htmlFor="contact-email"
                      className={`block text-body-sm font-medium mb-2 transition-colors duration-300 ${
                        focusedField === "email"
                          ? "text-primary-600 dark:text-primary-400"
                          : "text-surface-600 dark:text-surface-400"
                      }`}
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("email")}
                      onBlur={() => setFocusedField(null)}
                      placeholder="your@email.com"
                      required
                      autoComplete="email"
                      className="input-premium"
                    />
                  </div>

                  {/* Message */}
                  <div className="relative">
                    <label
                      htmlFor="contact-message"
                      className={`block text-body-sm font-medium mb-2 transition-colors duration-300 ${
                        focusedField === "message"
                          ? "text-primary-600 dark:text-primary-400"
                          : "text-surface-600 dark:text-surface-400"
                      }`}
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("message")}
                      onBlur={() => setFocusedField(null)}
                      placeholder="Tell me about your project, idea, or just say hello..."
                      required
                      rows={5}
                      className="input-premium resize-none"
                    />
                    {/* Character count */}
                    <span
                      className={`absolute bottom-3 right-4 text-body-xs transition-opacity duration-300 ${
                        formState.message.length > 0
                          ? "opacity-100"
                          : "opacity-0"
                      } ${
                        formState.message.length > 500
                          ? "text-amber-500"
                          : "text-surface-300 dark:text-surface-600"
                      }`}
                    >
                      {formState.message.length}
                    </span>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <motion.button
                      type="submit"
                      disabled={!isFormValid || status === "sending"}
                      className={`relative w-full sm:w-auto inline-flex items-center justify-center gap-2.5
                                  px-8 py-4 rounded-xl font-medium text-sm tracking-wide
                                  transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
                                  disabled:cursor-not-allowed overflow-hidden
                                  ${
                                    status === "success"
                                      ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20"
                                      : status === "error"
                                        ? "bg-red-500 text-white"
                                        : "bg-surface-950 dark:bg-surface-50 text-surface-50 dark:text-surface-950 hover:shadow-premium dark:hover:shadow-premium-dark disabled:opacity-40"
                                  }`}
                      whileHover={
                        status === "idle" && isFormValid
                          ? { scale: 1.02, y: -1 }
                          : {}
                      }
                      whileTap={
                        status === "idle" && isFormValid ? { scale: 0.98 } : {}
                      }
                    >
                      {status === "idle" && (
                        <>
                          <span>Send Message</span>
                          <SendIcon className="w-4 h-4" />
                        </>
                      )}
                      {status === "sending" && (
                        <>
                          <motion.div
                            className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{
                              duration: 0.8,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                          />
                          <span>Sending...</span>
                        </>
                      )}
                      {status === "success" && (
                        <motion.div
                          className="flex items-center gap-2"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{
                            duration: 0.4,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                        >
                          <CheckIcon className="w-4.5 h-4.5" />
                          <span>Message Sent!</span>
                        </motion.div>
                      )}
                      {status === "error" && (
                        <motion.div
                          className="flex items-center gap-2"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                        >
                          <span>Something went wrong. Try again.</span>
                        </motion.div>
                      )}
                    </motion.button>
                  </div>

                  {/* Privacy note */}
                  <motion.p
                    variants={itemVariants}
                    className="text-body-xs text-surface-400 dark:text-surface-600 pt-1"
                  >
                    Email Service in use - EmailJS
                  </motion.p>
                </form>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── Background Decoration ──────────────────────────── */}
      <div
        className="absolute top-1/4 -right-40 w-[500px] h-[500px] rounded-full
                    bg-primary-500/[0.025] dark:bg-primary-400/[0.035] blur-[120px]
                    pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full
                    bg-primary-500/[0.02] dark:bg-primary-400/[0.03] blur-[100px]
                    pointer-events-none"
        aria-hidden="true"
      />
    </section>
  );
}
