import { motion } from 'framer-motion';
import { ArrowDown, Download, Mail } from 'lucide-react';
import { cvPath } from '../data/profile';
import Avatar3D from '../avatar/Avatar3D';

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Hero() {
  return (
    <section id="home" className="relative mx-auto min-h-svh max-w-7xl px-5 pt-28 pb-12">
      <div className="grid items-end gap-10 lg:grid-cols-[1.15fr_.85fr]">
        <motion.div
          initial="hidden"
          animate="show"
          transition={{ delayChildren: 0.35, staggerChildren: 0.1 }}
          className="relative z-10"
        >
          <motion.p
            variants={item}
            className="mb-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[.22em]"
          >
            <span className="size-3 bg-[#D9FF57]" /> <span>IT professional · Phnom Penh</span>
          </motion.p>
          <motion.h1
            variants={item}
            className="font-display text-[clamp(4.5rem,12vw,10.5rem)] leading-[.78] font-black tracking-[-.07em]"
          >
            VIBOL
            <br />
            <span className="text-violet">UL.</span>
          </motion.h1>
          <motion.div
            variants={item}
            className="mt-10 grid gap-6 border-t-2 border-black pt-5 md:grid-cols-[1fr_1fr]"
          >
            <p className="text-xl font-semibold leading-snug">
              IT Support & systems, networking, and practical development.
            </p>
            <p className="leading-relaxed text-muted">
              I troubleshoot technical issues, investigate problems, and build reliable solutions
              for real users.
            </p>
          </motion.div>
          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">
              Selected work ↓
            </a>
            <a href={cvPath} download className="btn">
              <Download size={17} />
              Download CV
            </a>
            <a href="#contact" aria-label="Go to contact section" className="btn px-3">
              <Mail size={17} />
            </a>
          </motion.div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="relative"
        >
          <div className="on-yellow absolute -top-5 -right-2 z-10 rotate-3 bg-[#D9FF57] px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#18181b]">
            Open to opportunities
          </div>
          <div className="relative h-[520px] w-full overflow-hidden border-2 border-black bg-white">
            <Avatar3D className="h-full w-full" />
          </div>
          <div className="grid grid-cols-3 border-x-2 border-b-2 border-black bg-panel text-center">
            <div className="p-3">
              <b>EN / KH</b>
              <small className="block text-muted">Languages</small>
            </div>
            <div className="border-x-2 border-black p-3">
              <b>IT</b>
              <small className="block text-muted">Focus</small>
            </div>
            <div className="p-3">
              <b>PP</b>
              <small className="block text-muted">Based</small>
            </div>
          </div>
        </motion.div>
      </div>
      <a
        href="#about"
        className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center text-xs text-muted md:flex"
      >
        Scroll
        <ArrowDown size={16} className="mt-1 motion-safe:animate-bounce" />
      </a>
    </section>
  );
}
