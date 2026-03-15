import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section className="min-h-screen grid md:grid-cols-2 position-relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-grid-pattern opacity-100" />
        <div className="absolute top-0 bottom-0 left-1/2 w-px bg-gradient-to-b from-transparent via-[rgba(198,241,53,0.15)] to-transparent" />
        <div className="absolute w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(198,241,53,0.04)_0%,transparent_70%)] -top-[100px] -right-[100px]" />
        <div className="absolute w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(56,232,208,0.04)_0%,transparent_70%)] bottom-0 left-[100px]" />
      </div>

      <div className="flex flex-col justify-end p-6 md:p-16 pb-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="inline-flex items-center gap-3 font-mono text-[0.68rem] text-cyber-lime tracking-[0.15em] mb-8"
        >
          <div className="w-8 h-px bg-cyber-lime" />
          SOC Analyst · IT Professional · MSc Cybersecurity
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="font-display text-[clamp(4.5rem,9vw,9rem)] leading-[0.88] tracking-[0.02em] mb-2 text-[var(--txt)]"
        >
          DAMILARE<em className="block text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.2)] not-italic">ADEGBITE</em>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="font-mono text-[0.75rem] text-cyber-cyan tracking-[0.15em] mb-10"
        >
          // aka Cybernuel
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="max-w-[420px] text-[0.95rem] text-[var(--dim)] leading-[1.75] mb-12"
        >
          <strong className="text-[var(--txt)] font-medium">6+ years securing systems, supporting users, and solving problems.</strong> Currently SOC Analyst at Amdari, monitoring threats, triaging incidents, and responding across client environments. Equally at home on a service desk or inside a SIEM.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="flex flex-wrap gap-4"
        >
          <a href="#contact" className="inline-flex items-center gap-2 px-9 py-4 bg-cyber-lime text-[var(--ink)] font-bold text-[0.78rem] tracking-[0.12em] uppercase hover:bg-[#d8ff3f] hover:-translate-y-0.5 transition-all duration-200">
            Let's Talk →
          </a>
          <a href="#experience" className="inline-flex items-center gap-2 px-9 py-4 bg-transparent text-[var(--txt)] font-medium text-[0.78rem] tracking-[0.12em] uppercase border border-[var(--line2)] hover:border-[rgba(255,255,255,0.3)] hover:-translate-y-0.5 transition-all duration-200">
            View Experience
          </a>
        </motion.div>
      </div>

      <div className="relative flex items-end p-6 md:p-16 md:pl-8 z-10">
        <div className="w-full">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="grid grid-cols-2 gap-px bg-[var(--line)] border border-[var(--line)] mb-8"
          >
            {[
              { n: "6+", l: "Years in IT & Security" },
              { n: "12", l: "Certifications" },
              { n: "MSc", l: "Cybersecurity, Edinburgh Napier University" },
              { n: "UK", l: "Based · Open to Relocation" }
            ].map((stat, i) => (
              <div key={i} className="bg-[var(--card)] p-8">
                <div className="font-display text-5xl leading-none text-cyber-lime tracking-[0.02em]">{stat.n}</div>
                <div className="text-[0.68rem] tracking-[0.15em] uppercase text-[var(--dim)] mt-2 font-medium">{stat.l}</div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1 }}
            className="flex flex-wrap gap-2"
          >
            {["CompTIA Security+", "CompTIA CySA+", "SC-200", "AZ-900", "Cisco Ethical Hacker"].map((cert, i) => (
              <span key={i} className="font-mono text-[0.62rem] px-3 py-1.5 bg-[var(--lime-dim)] text-cyber-lime tracking-[0.08em] border border-[rgba(198,241,53,0.2)]">
                {cert}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.2 }}
        className="absolute bottom-10 left-6 md:left-16 flex items-center gap-3 text-[0.65rem] tracking-[0.2em] uppercase text-[var(--dim)] z-10"
      >
        <div className="w-12 h-px bg-[var(--dim)] relative overflow-hidden">
          <div className="absolute top-0 left-[-100%] w-full h-full bg-cyber-lime animate-[slide_2s_1.5s_infinite]" />
        </div>
        Scroll to explore
      </motion.div>
    </section>
  );
}
