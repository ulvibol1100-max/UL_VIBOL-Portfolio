import { motion } from 'framer-motion';
import Section from '../components/Section';
import { jobs } from '../data/content';

export default function Experience() {
  return (
    <Section id="experience" title="My Professional Journey">
      <ol className="border-t-2 border-black">
        {jobs.map((j, i) => (
          <motion.li
            key={j.role}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
            className="grid border-b-2 border-black md:grid-cols-[16rem_1fr]"
          >
            <div className="border-b-2 border-black p-5 md:border-r-2 md:border-b-0">
              <span className="font-mono text-xs">0{i + 1}</span>
              <p className="mt-8 font-display text-2xl font-black">{j.place}</p>
            </div>
            <div className="p-5 md:p-8">
              <h3 className="font-display text-3xl font-black md:text-4xl">{j.role}</h3>
              <ul className="mt-6 grid gap-x-8 md:grid-cols-2">
                {j.duties.map((d) => (
                  <li key={d} className="border-t border-black/20 py-3 text-sm leading-relaxed">
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}
