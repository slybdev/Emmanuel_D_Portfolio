import { motion } from 'framer-motion';

export function About() {
  const metaData = [
    { icon: "📍", label: "Location", val: "London, United Kingdom" },
    { icon: "💼", label: "Current Role", val: "SOC Analyst at Amdari, London" },
    { icon: "🎓", label: "Education", val: "MSc Cybersecurity, Edinburgh Napier University" },
    { icon: "⏱", label: "Total Experience", val: "6 years across cybersecurity, IT support and network security" },
    { icon: "🗣", label: "Communication", val: "Technical depth with the ability to explain clearly to any audience" },
    { icon: "✉️", label: "Email", val: "m33tdamilare@gmail.com" },
    { icon: "📱", label: "Phone", val: "+44 7827 192714" }
  ];

  return (
    <section className="sec" id="about">
      <div className="wrap">
        <div className="aboutgrid grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-20 items-start">
          <motion.div 
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.65 }}
            className="aboutcopy"
          >
            <div className="slabel inline-flex items-center gap-3 font-mono text-[0.62rem] text-[var(--lime)] tracking-[0.22em] uppercase mb-5">
              <span className="w-8 h-px bg-[var(--lime)]" />
              Who I Am
            </div>
            <h2 className="font-display text-[clamp(2.8rem,5vw,5rem)] leading-[0.95] tracking-[0.02em] mb-14 text-[var(--txt)]">
              The person<br />behind the screen
            </h2>
            <p className="text-[0.96rem] color-[var(--mid)] leading-[1.92] mb-6">
              <span className="font-display text-[4rem] float-left leading-[0.75] mr-1 mt-1 text-[var(--lime)]">M</span>
              y name is Emmanuel Damilare Adegbite and most people in the industry know me as <strong className="text-[var(--txt)] font-medium">Cybernuel</strong>. I got into technology because I genuinely wanted to understand how things work and, more importantly, how they can go wrong. That curiosity pulled me toward security, where understanding the attacker's perspective turns out to be one of the most useful skills a defender can have.
            </p>
            <p className="text-[0.96rem] color-[var(--mid)] leading-[1.92] mb-6">
              I started my career in Nigeria, working across cybersecurity and network security for several years before coming to the UK to complete my <strong className="text-[var(--txt)] font-medium">MSc in Cybersecurity at Edinburgh Napier University</strong>. That move sharpened a lot of things — not just technically, but in terms of how I collaborate in cross-functional teams, how I communicate under pressure and how I translate complex findings into language that actually helps people make decisions.
            </p>
            <p className="text-[0.96rem] color-[var(--mid)] leading-[1.92] mb-6">
              Today I work at <strong className="text-[var(--txt)] font-medium">Amdari in London as a SOC Analyst</strong>, where I monitor security events, investigate alerts and respond to incidents across multiple client environments. It is fast-paced, detail-heavy work and I find it genuinely rewarding. Outside of that I keep building — tools, labs, simulations — because the threat landscape does not stand still and neither does my learning.
            </p>
            <p className="text-[0.96rem] color-[var(--mid)] leading-[1.92] mb-6">
              One thing that sets me apart is that I move comfortably between technical and non-technical audiences. I can walk an engineer through a MITRE ATT&CK-based investigation and then turn around and explain exactly what happened and what it means to someone who has never opened a terminal. That gap between technical depth and human clarity is something I have worked hard to close.
            </p>
            <div className="pullquote mt-8 p-7 bg-[var(--limebg)] border-l-3 border-[var(--lime)]">
              <p className="text-[0.9rem] italic text-[var(--txt)] leading-[1.78]">
                "I want to work somewhere that treats security as a core part of how they operate, not an afterthought. Whether the role is in a SOC, on a service desk or somewhere in between, I bring the same level of care and attention to every environment I work in."
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="metameta flex flex-col gap-3"
          >
            {metaData.map((item, i) => (
              <div key={i} className="mcard flex items-start gap-4 p-5 bg-[var(--card)] border border-[var(--line)] transition-all duration-200 hover:border-[var(--line2)]">
                <div className="micon text-[1.1rem] shrink-0 mt-0.5">{item.icon}</div>
                <div>
                  <div className="mlabel font-mono text-[0.57rem] uppercase tracking-[0.15em] text-[var(--dim)] mb-1">{item.label}</div>
                  <div className="mval text-[0.85rem] font-medium text-[var(--txt)] leading-[1.45]">{item.val}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
