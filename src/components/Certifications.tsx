import { motion } from 'framer-motion';

export function Certifications() {
  const certifications = [
    { name: "CompTIA Security+", issuer: "CompTIA", date: "2024" },
    { name: "CompTIA CySA+", issuer: "CompTIA", date: "2024" },
    { name: "Microsoft SC-200", issuer: "Microsoft", date: "2024" },
    { name: "Microsoft AZ-900", issuer: "Microsoft", date: "2023" },
    { name: "Cisco Ethical Hacker", issuer: "Cisco", date: "2023" },
    { name: "ITIL 4 Foundation", issuer: "AXELOS", date: "2023" },
    { name: "Google Cybersecurity", issuer: "Google", date: "2023" },
    { name: "ISC2 CC", issuer: "ISC2", date: "2023" }
  ];

  return (
    <section className="sec bg-[var(--surface)]" id="certifications">
      <div className="wrap">
        <motion.div 
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.65 }}
          className="slabel inline-flex items-center gap-3 font-mono text-[0.62rem] text-[var(--lime)] tracking-[0.22em] uppercase mb-5"
        >
          <span className="w-8 h-px bg-[var(--lime)]" />
          Verified Expertise
        </motion.div>
        <motion.h2 
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="font-display text-[clamp(2.8rem,5vw,5rem)] leading-[0.95] tracking-[0.02em] mb-16 text-[var(--txt)]"
        >
          Professional Certifications
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--line)] border border-[var(--line)]">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="bg-[var(--bg)] p-10 group hover:bg-[var(--surface)] transition-colors duration-300"
            >
              <div className="w-12 h-12 rounded-full border border-[var(--line)] flex items-center justify-center text-[var(--lime)] mb-8 group-hover:border-[var(--lime)] group-hover:bg-[var(--limebg)] transition-all duration-300">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-[1.1rem] font-medium text-[var(--txt)] leading-tight mb-4">{cert.name}</h3>
              <div className="flex justify-between items-center mt-auto pt-4 border-t border-[var(--line)]">
                <span className="text-[0.6rem] font-mono text-[var(--cyan)] tracking-widest uppercase">{cert.issuer}</span>
                <span className="text-[0.6rem] font-mono text-[var(--dim)]">{cert.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
