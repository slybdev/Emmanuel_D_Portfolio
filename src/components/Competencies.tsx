import { motion } from 'framer-motion';

export function Competencies() {
  const items = [
    {
      icon: "🛡️",
      title: "Cybersecurity Operations",
      color: "var(--lime)",
      body: "Most of my career has been security work — monitoring threats, investigating incidents and testing defences before attackers find them. I know how attackers think because I have simulated their techniques in controlled environments, and I bring that offensive mindset into every defensive task I take on.",
      list: [
        "Security Operations Centre monitoring and daily alert triage",
        "Incident detection, response, containment and post-incident reporting",
        "Threat hunting using MITRE ATT&CK techniques",
        "SIEM platforms including Splunk and the ELK Stack used daily",
        "Penetration testing and vulnerability assessment across systems and applications",
        "Network security and IDS/IPS management using Snort",
        "Packet analysis with Wireshark and scanning with Nessus and Burp Suite",
        "Firewall rule management and security policy configuration",
        "Threat intelligence gathering and indicator of compromise identification",
        "Red team exercises and risk reduction across enterprise environments"
      ]
    },
    {
      icon: "💻",
      title: "IT Support and Infrastructure",
      color: "var(--cyan)",
      body: "Good security only works when the underlying IT environment is well understood. My time as a Service Desk Analyst at Paypoint gave me hands-on experience with endpoint management, user administration and first-contact technical support. That background makes me a more rounded security professional because I understand the environment I am protecting.",
      list: [
        "Service desk and ITIL-aligned ticket management with SLA ownership",
        "Active Directory and Azure EntraID user and group administration",
        "Endpoint management via Microsoft Intune, SCCM and MDM",
        "Windows, macOS and Linux support in hybrid environments",
        "Remote troubleshooting and first-contact resolution",
        "Hardware, software, networking and application fault resolution",
        "Knowledge base creation and process documentation",
        "TCP/IP, DNS, DHCP and VPN configuration and troubleshooting",
        "GDPR compliance throughout user administration and data access",
        "Identifying recurring issues and driving process improvements"
      ]
    },
    {
      icon: "☁️",
      title: "Cloud, Compliance and Communication",
      color: "var(--red)",
      body: "Security does not exist in isolation. I have worked across cloud platforms, contributed to compliance programmes and presented findings to both technical and non-technical audiences. Getting things done in a modern organisation means being able to do all three without losing accuracy or clarity along the way.",
      list: [
        "Microsoft Azure and AWS cloud security architecture and hardening",
        "Azure Monitor, Azure AD and cloud access control management",
        "Microsoft Defender for Endpoint and Microsoft Sentinel",
        "ISO/IEC 27001 and NIST Cybersecurity Framework auditing",
        "GDPR compliance and data protection controls",
        "Security reporting and stakeholder dashboards for non-technical leaders",
        "Python and PowerShell scripting for security automation",
        "Bash scripting for log analysis and workflow automation",
        "Root cause analysis and evidence-based process improvement",
        "Explaining technical security findings in plain, accessible language"
      ]
    }
  ];

  return (
    <section className="sec bg-[var(--bg)]" id="competencies">
      <div className="wrap">
        <motion.div 
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.65 }}
          className="slabel inline-flex items-center gap-3 font-mono text-[0.62rem] text-[var(--lime)] tracking-[0.22em] uppercase mb-5"
        >
          <span className="w-8 h-px bg-[var(--lime)]" />
          What I Bring
        </motion.div>
        <motion.h2 
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="font-display text-[clamp(2.8rem,5vw,5rem)] leading-[0.95] tracking-[0.02em] mb-14 text-[var(--txt)]"
        >
          Core Competencies
        </motion.h2>

        <div className="cgrid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--line)]">
          {items.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.65, delay: 0.1 * i }}
              className="ccard group bg-[var(--card)] p-10 relative overflow-hidden transition-colors duration-220 hover:bg-[var(--card2)]"
            >
              <div 
                className="absolute top-0 left-0 right-0 h-[3px] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
                style={{ backgroundColor: item.color }}
              />
              <div className="cicon text-[1.7rem] mb-5">{item.icon}</div>
              <h3 className="ctitle font-display text-[1.55rem] tracking-[0.04em] mb-3.5 text-[var(--txt)]">{item.title}</h3>
              <p className="cbody text-[0.83rem] text-[var(--mid)] leading-[1.72] mb-6">{item.body}</p>
              <ul className="clist list-none flex flex-col gap-2">
                {item.list.map((li, idx) => (
                  <li key={idx} className="text-[0.82rem] text-[var(--mid)] pl-4 relative leading-[1.52]">
                    <span className="absolute left-0 text-[var(--lime)] text-[0.64rem] top-[0.15rem]">---</span>
                    {li}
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
