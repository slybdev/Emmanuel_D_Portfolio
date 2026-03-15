import { motion } from 'framer-motion';

export function Projects() {
  const projects = [
    {
      title: "SSH Brute-Force",
      category: "Security Tool",
      description: "Python tool for simulating password-guessing attacks on SSH systems, built for ethical hacking research.",
      tags: ["Python", "Paramiko", "Security"],
      link: "https://github.com/Cybernuel"
    },
    {
      title: "Splunk Log Hunting",
      category: "Blue Team",
      description: "Ingested JSON logs into Splunk and built SPL queries to hunt for encoded PowerShell and malicious IPs.",
      tags: ["Splunk", "SPL", "Blue Team"],
      link: "https://github.com/Cybernuel"
    },
    {
      title: "Ransomware Simulator",
      category: "Malware Research",
      description: "Simulates file encryption with .locked extension and a ransom note, with safe decryption mechanisms.",
      tags: ["Python", "Cryptography"],
      link: "https://github.com/Cybernuel"
    },
    {
      title: "AD Lab Enumeration",
      category: "Red Team",
      description: "Active Directory internal enumeration, password attacks, and privilege escalation exercises.",
      tags: ["AD", "Red Team", "Hashcat"],
      link: "https://github.com/Cybernuel"
    },
    {
      title: "Honey Pot (T-Pot)",
      category: "Threat Intel",
      description: "Platform that captures and analyses real-world attacks for threat intelligence gathering.",
      tags: ["T-Pot", "Threat Intel"],
      link: "https://github.com/Cybernuel"
    },
    {
      title: "Packet Sniffer",
      category: "Network Security",
      description: "Lightweight Python packet sniffer using Scapy for real-time network traffic analysis.",
      tags: ["Python", "Scapy", "Network"],
      link: "https://github.com/Cybernuel"
    }
  ];

  return (
    <section className="sec bg-[var(--bg)]" id="projects">
      <div className="wrap">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <motion.div 
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.65 }}
              className="slabel inline-flex items-center gap-3 font-mono text-[0.62rem] text-[var(--lime)] tracking-[0.22em] uppercase mb-5"
            >
              <span className="w-8 h-px bg-[var(--lime)]" />
              Selected Works
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="font-display text-[clamp(2.8rem,5vw,5rem)] leading-[0.95] tracking-[0.02em] text-[var(--txt)]"
            >
              Security Projects
            </motion.h2>
          </div>
          <motion.a 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.3 }}
            href="https://github.com/Cybernuel" 
            target="_blank" 
            className="text-[0.65rem] tracking-[0.22em] uppercase text-[var(--cyan)] hover:text-[var(--lime)] transition-colors flex items-center gap-3 font-mono cursor-none"
          >
            EXPLORE GITHUB <span className="text-lg">↗</span>
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--line)] border border-[var(--line)]">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-[var(--bg)] p-10 hover:bg-[var(--surface)] transition-all duration-300 flex flex-col h-full"
            >
              <div className="font-mono text-[0.55rem] text-[var(--dim)] tracking-[0.2em] uppercase mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--cyan)]" />
                {project.category}
              </div>
              <h3 className="font-display text-[1.8rem] tracking-[0.02em] text-[var(--txt)] mb-5 group-hover:text-[var(--lime)] transition-colors">
                {project.title}
              </h3>
              <p className="text-[0.87rem] text-[var(--mid)] leading-relaxed mb-8 flex-grow">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-10">
                {project.tags.map((tag, j) => (
                  <span key={j} className="text-[0.55rem] font-mono text-[var(--dim)] px-2 py-1 border border-[var(--line)] uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
              <a 
                href={project.link} 
                target="_blank" 
                className="inline-flex items-center gap-3 text-[0.65rem] tracking-[0.2em] uppercase font-bold text-[var(--lime)] hover:gap-5 transition-all cursor-none"
              >
                VIEW SOURCE <span>→</span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
