import { Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { skillGroups } from '../data';

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#050505] transition-colors duration-300 relative overflow-hidden">
      {/* Decorative backdrop dot matrix */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 bg-emerald-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-emerald-500/10 border-l-2 border-emerald-500 text-emerald-400 px-3.5 py-1 rounded-none text-xs font-semibold tracking-wider uppercase font-mono mb-4"
          >
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Technical Skills</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tighter text-white leading-[1]"
          >
            Technical <span className="text-emerald-500">skills</span>
          </motion.h2>
          <p className="text-zinc-300 mt-5 max-w-2xl mx-auto text-base leading-relaxed">
            Tools and techniques across generative AI, agents and app development.
          </p>
          <div className="w-16 h-[2px] bg-emerald-500 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="p-6 bg-zinc-900/40 border border-white/5 hover:border-emerald-500/20 transition-colors"
            >
              <h3 className="text-base font-bold tracking-tight text-white border-b border-white/5 pb-3 mb-4">
                {group.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="px-3 py-1.5 bg-zinc-950 border border-white/10 text-xs font-mono font-semibold text-zinc-200">
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
