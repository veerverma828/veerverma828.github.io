import { Briefcase } from 'lucide-react';

const jobs = [
  {
    role: 'Full-Stack Training',
    company: 'LTM',
    period: 'May 2026',
    detail: 'Trained in full-stack web development and applied it by building hands-on frontend and backend projects, using AI tools to speed up development.',
  },
  {
    role: 'Full-Stack Developer',
    company: 'Freelance',
    period: 'Contract',
    detail: 'Contract projects that convert existing WordPress sites into modern web applications built with React and Vite.',
  },
  {
    role: 'Web Developer',
    company: 'Chetu',
    period: 'Feb 2025 – Jun 2025',
    detail: 'Developed and maintained features across the frontend and backend of a job portal application.',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-[#050505] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-flex items-center space-x-2 bg-emerald-500/10 border-l-2 border-emerald-500 text-emerald-400 px-3.5 py-1 text-xs font-semibold tracking-wider uppercase font-mono mb-4">
            <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Where I have worked</span>
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tighter text-white leading-[1]">
            Experience &amp; <span className="text-emerald-500">training</span>
          </h2>
          <div className="w-16 h-[2px] bg-emerald-500 mx-auto mt-6" />
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {jobs.map((job) => (
            <li key={job.company} className="bg-[#0b0b0b] border border-white/5 p-6">
              <p className="text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-400">{job.period}</p>
              <h3 className="mt-3 text-lg font-bold text-white">{job.role}</h3>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">{job.company}</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">{job.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
