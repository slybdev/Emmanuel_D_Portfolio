import { motion } from 'framer-motion';

export function Skills() {
  const skillGroups = [
    {
      category: "Security Operations",
      skills: ["SIEM (Splunk/ELK)", "Incident Response", "Threat Hunting", "Vulnerability Management", "SOAR", "EDR/XDR"]
    },
    {
      category: "Network & Infrastructure",
      skills: ["Active Directory", "Azure EntraID", "Firewalls/IDS/IPS", "Cloud Security (Azure/AWS)", "Windows/Linux Admin", "VPN/DDoS Mitigation"]
    },
    {
      category: "Tools & Frameworks",
      skills: ["Wireshark / Nmap", "Metasploit / Burp Suite", "NIST / ISO 27001", "ITIL Framework", "Python Automation", "ServiceNow / Jira"]
    }
  ];

  return (
    <section className="sec bg-[var(--bg)]" id="skills">
      <div className="wrap">
        <motion.div 
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.65 }}
          className="slabel inline-flex items-center gap-3 font-mono text-[0.62rem] text-[var(--lime)] tracking-[0.22em] uppercase mb-5"
        >
          <span className="w-8 h-px bg-[var(--lime)]" />
          Technical Arsenal
        </motion.div>
        <motion.h2 
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="font-display text-[clamp(2.8rem,5vw,5rem)] leading-[0.95] tracking-[0.02em] mb-16 text-[var(--txt)]"
        >
          Core Technical Skills
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {skillGroups.map((group, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.65, delay: 0.2 + (i * 0.1) }}
            >
              <h3 className="font-display text-[1.4rem] tracking-[0.05em] uppercase mb-8 text-[var(--cyan)]">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill, j) => (
                  <div 
                    key={j}
                    className="px-4 py-2 border border-[var(--line)] bg-[var(--surface)] text-[0.78rem] text-[var(--mid)] font-mono tracking-tight hover:border-[var(--lime)] hover:text-[var(--lime)] transition-colors duration-300"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
