import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section className="hero min-h-screen grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] relative overflow-hidden">
      <div className="hbg absolute inset-0 pointer-events-none">
        <div className="hgrid absolute inset-0 bg-grid-pattern transition-[background-image] duration-350" />
        <div className="hvline absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[var(--limeborder)] to-transparent hidden lg:block" />
        <div className="hglow1 absolute -top-[120px] -right-[80px] w-[700px] h-[700px] rounded-full bg-[radial-gradient(circle,var(--limebg)_0%,transparent_65%)] transition-colors duration-350" />
        <div className="hglow2 absolute -bottom-[60px] left-[60px] w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(56,232,208,0.04)_0%,transparent_65%)]" />
      </div>

      <div className="hleft flex flex-col justify-end px-6 md:px-16 pb-12 lg:pb-20 pt-32 lg:pt-40 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="eyebrow inline-flex items-center gap-3 font-mono text-[0.67rem] text-[var(--lime)] tracking-[0.15em] mb-8"
        >
          <span className="w-8 h-px bg-[var(--lime)]" />
          SOC Analyst &nbsp;·&nbsp; Cybersecurity &nbsp;·&nbsp; IT Professional
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="font-display text-[clamp(4rem,8vw,9rem)] leading-[0.88] tracking-[0.02em] mb-2 text-[var(--txt)]"
        >
          DAMILARE<span className="block text-transparent [-webkit-text-stroke:1.5px_var(--line2)]">ADEGBITE</span>
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.44 }}
          className="handle font-mono text-[0.74rem] text-[var(--cyan)] tracking-[0.15em] mb-10"
        >
          // Cybernuel &nbsp;·&nbsp; London, United Kingdom
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.58 }}
          className="herobio max-w-[440px] text-[0.97rem] text-[var(--mid)] leading-[1.88] mb-12"
        >
          <strong className="text-[var(--txt)] font-medium">Six years of keeping systems secure, users supported and teams moving forward.</strong> I work as a SOC Analyst at Amdari in London, monitoring threats across client environments every day. I bring technical depth and the ability to explain what is happening clearly to anyone in the room, whether they are an engineer or a director.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.72 }}
          className="herobtns flex flex-wrap gap-4"
        >
          <a href="#contact" className="bp inline-flex items-center gap-2 px-9 py-4 bg-[var(--lime)] text-[var(--on-lime)] font-sans text-[0.77rem] font-semibold tracking-[0.12em] uppercase no-underline transition-all duration-200 hover:opacity-80 hover:-translate-y-0.5 cursor-none">
            Let's Talk →
          </a>
          <a href="#experience" className="bs inline-flex items-center px-9 py-4 bg-transparent text-[var(--txt)] font-sans text-[0.77rem] font-medium tracking-[0.12em] uppercase no-underline border border-[var(--line2)] transition-all duration-200 hover:border-[var(--mid)] hover:-translate-y-0.5 cursor-none">
            View My Work
          </a>
        </motion.div>
      </div>

      <div className="hright relative flex items-end px-6 md:px-16 lg:px-8 pb-12 lg:pb-20 pt-12 z-10">
        <div className="hrightinner w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.88 }}
            className="statgrid grid grid-cols-2 gap-px bg-[var(--line)] border border-[var(--line)] mb-8"
          >
            {[
              { n: "6+", l: "Years in IT and Security" },
              { n: "12", l: "Active Certifications" },
              { n: "MSc", l: "Cybersecurity, Edinburgh Napier" },
              { n: "UK", l: "London, Open to Relocation" }
            ].map((s, i) => (
              <div key={i} className="stat bg-[var(--card)] p-8 transition-colors duration-350">
                <div className="statn font-display text-[3.5rem] leading-none text-[var(--lime)]">{s.n}</div>
                <div className="statl text-[0.66rem] tracking-[0.15em] uppercase text-[var(--dim)] mt-1 font-medium">{s.l}</div>
              </div>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.04 }}
            className="pills flex flex-wrap gap-2"
          >
            {[
              "CompTIA Security+", "CompTIA CySA+", "SC-200", "AZ-900", "Cisco Ethical Hacker", "Qualys VMDR"
            ].map((p, i) => (
              <span key={i} className="pill font-mono text-[0.59rem] px-3 py-1 bg-[var(--limebg)] text-[var(--lime)] border border-[var(--limeborder)] tracking-[0.07em] transition-colors duration-350">
                {p}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.2 }}
        className="scrollcue absolute bottom-10 left-6 md:left-16 flex items-center gap-3 text-[0.61rem] tracking-[0.2em] uppercase text-[var(--dim)] z-10"
      >
        <div className="sline w-12 h-px bg-[var(--dim)] relative overflow-hidden">
          <div className="absolute top-0 left-[-100%] w-full h-full bg-[var(--lime)] animate-[scan_2.2s_1.6s_infinite]" />
        </div>
        Scroll to explore
      </motion.div>
    </section>
  );
}
