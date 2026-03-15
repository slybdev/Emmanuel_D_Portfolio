import { motion } from 'framer-motion';

const education = [
  {
    degree: "MSc Cybersecurity",
    school: "Edinburgh Napier University, UK",
    period: "2024 – 2025",
    description: "Specialized in advanced security frameworks, digital forensics, and incident response. Focused on blue team operations and threat intelligence."
  },
  {
    degree: "B.Eng Computer Engineering",
    school: "University of Ilorin, Nigeria",
    period: "2015 – 2021",
    description: "Core engineering principles, network architecture, and software development. Developed a strong foundation in systems thinking and problem-solving."
  },
  {
    degree: "National Diploma in Computer Science",
    school: "Gateway Polytechnic, Nigeria",
    period: "2013 – 2014",
    description: "Introductory computer science, programming fundamentals, and database management."
  }
];

export function Education() {
  return (
    <section id="education" className="py-24 px-6 md:px-16 bg-[var(--paper)] relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <div className="font-mono text-[0.65rem] text-cyber-lime tracking-[0.2em] uppercase mb-4 flex items-center gap-3">
            <div className="w-8 h-px bg-cyber-lime" />
            Academic Background
          </div>
          <h2 className="font-display text-6xl md:text-8xl tracking-tight text-[var(--txt)]">EDUCATION</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[var(--line)] border border-[var(--line)]">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              whileHover={{ backgroundColor: "var(--card2)" }}
              className="bg-[var(--card)] p-12 group transition-colors"
            >
              <div className="font-mono text-[0.6rem] text-cyber-cyan mb-6 group-hover:text-cyber-lime transition-colors">
                {edu.period} //
              </div>
              <h3 className="text-2xl font-medium text-[var(--txt)] mb-2">{edu.degree}</h3>
              <div className="text-[0.9rem] text-cyber-lime font-mono tracking-wider mb-6">{edu.school}</div>
              <p className="text-[0.9rem] text-[var(--dim)] leading-relaxed">
                {edu.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
