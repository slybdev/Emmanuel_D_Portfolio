import { useState } from 'react';
import { motion } from 'framer-motion';

export function Experience() {
  const [activeTab, setActiveTab] = useState(0);

  const experiences = [
    {
      role: "SOC Analyst",
      company: "Amdari · London, United Kingdom",
      period: "February 2026 to Present",
      badge: "CURRENT",
      badgeClass: "bcyber",
      points: [
        "Monitor security alerts across multiple client environments every day using <strong>Splunk and the ELK Stack</strong>, triaging incidents and escalating those that need senior attention quickly and accurately",
        "Review logs, network traffic and endpoint data to separate genuine threats from false positives — work that requires both technical knowledge and calm, consistent judgement under pressure",
        "Carry out <strong>threat hunting using MITRE ATT&CK</strong> techniques, looking proactively for indicators of compromise before they develop into full incidents",
        "Support incident response from initial containment right through to evidence collection and writing the first investigation report for handover to senior analysts",
        "Keep IDS/IPS rules and firewall policies current as the threat landscape changes, feeding emerging intelligence back into detection logic to reduce gaps",
        "Produce clear security dashboards and written reports so clients and internal stakeholders always understand what is happening and what action is being taken",
        "Work alongside internal IT teams to implement security controls and close vulnerabilities identified during assessments, improving the overall security posture of each client environment",
        "Use Microsoft Sentinel as part of the day to day monitoring workflow, building and refining analytics rules to surface threats that might otherwise sit quietly in the noise of a busy environment.",
        "Work with Microsoft Defender for Endpoint to investigate endpoint alerts, review device timelines and take action on threats that have made it past the perimeter, whether that means isolating a device, running a live response session or escalating with a full picture of what happened."
      ]
    },
    {
      role: "Service Desk Analyst",
      company: "Paypoint Plc · United Kingdom (Hybrid)",
      period: "March 2024 to September 2024",
      badge: "IT SUPPORT",
      badgeClass: "bit",
      kpis: [
        { n: "ITIL", l: "Framework Applied" },
        { n: "High", l: "First Contact Resolution" }
      ],
      points: [
        "Owned the ticket queue in <strong>ServiceNow and Jira</strong>, keeping SLA targets on track and resolving the majority of issues at first contact without needing to escalate",
        "Provided technical support for Windows, macOS and mobile platforms both remotely and in person, covering hardware faults, software issues, application problems and connectivity failures",
        "Administered user accounts, group policies and access controls in <strong>Active Directory and Azure EntraID</strong> with GDPR compliance as a constant requirement, not an afterthought",
        "Used <strong>SCCM, Intune and Azure</strong> to manage the device estate, push software updates and improve overall system reliability across the organisation",
        "Wrote and maintained knowledge base articles that helped colleagues resolve common issues faster and gave end users the tools to self-serve where possible",
        "Spotted patterns in recurring incidents, brought them to the team's attention and contributed to process changes that reduced repeat contacts and unnecessary downtime"
      ]
    },
    {
      role: "Cybersecurity Analyst Intern",
      company: "Hacksecure, UK",
      period: "March 2025 to June 2025",
      badge: "CYBER",
      badgeClass: "bcyber",
      points: [
        "Carried out <strong>penetration tests and vulnerability assessments</strong> on client systems, documenting every finding clearly so the remediation team could act without needing to ask follow-up questions",
        "Managed and secured Active Directory environments, setting up accounts, tightening permission boundaries and enforcing security policies to protect sensitive data",
        "Configured and monitored <strong>Snort IDS rules</strong> for real-time threat detection, improving detection accuracy progressively over the course of the placement",
        "Supported incident response by analysing logs, maintaining SIEM dashboards and writing clear initial investigation reports for senior analysts to pick up from",
        "Used <strong>Wireshark, Nessus and Burp Suite</strong> to carry out network and application security assessments alongside more experienced colleagues"
      ]
    },
    {
      role: "International Student Ambassador",
      company: "Edinburgh Napier University, UK",
      period: "November 2024 to November 2025",
      badge: "COMMS",
      badgeClass: "bit",
      kpis: [
        { n: "500+", l: "Students Reached" },
        { n: "+18%", l: "Follow-up Attendance" }
      ],
      points: [
        "Acted as a genuine point of contact for prospective students, answering honest questions about admissions, course content and what life in the UK actually looks like day to day",
        "Delivered presentations at open days, university fairs and industry events, speaking to over <strong>500 prospective students and their families</strong> across the year",
        "Talked through cybersecurity career paths and current industry trends in a way that resonated, contributing to an <strong>18 percent increase in follow-up session attendance</strong> for tech programmes",
        "Supported international students with academic questions and cultural adjustment throughout their studies, helping retention rates stay strong across the cohort",
        "Represented the university at conferences and networking events, raising the profile of its cybersecurity and technology programmes with industry professionals"
      ]
    },
    {
      role: "Customer Service Representative",
      company: "William Hill, Edinburgh, UK",
      period: "September 2024 to February 2026",
      badge: "CX",
      badgeClass: "bcx",
      kpis: [
        { n: "+20%", l: "Satisfaction Rating" },
        { n: "-25%", l: "Repeat Contacts" }
      ],
      points: [
        "Handled customer queries across live chat, phone and email, resolving problems accurately and within agreed response times while keeping a calm and professional tone throughout",
        "Contributed to a <strong>20 percent increase in team satisfaction ratings</strong> by focusing on genuine first-contact resolution rather than closing tickets and moving on",
        "Reduced repeat contacts by <strong>25 percent</strong> by identifying the root causes of common problems and working with other departments to fix them properly",
        "Explained account features and technical issues in plain, accessible language, which made it easier for customers to understand their options and take action without frustration",
        "Kept records accurate and fed useful insights from customer interactions back into team briefings to support ongoing service improvements"
      ]
    },
    {
      role: "Cybersecurity Analyst",
      company: "DOTS ICT Institute of Technology · Ogun State, Nigeria",
      period: "March 2023 to February 2024",
      badge: "CYBER",
      badgeClass: "bcyber",
      kpis: [
        { n: "-40%", l: "Risk Exposure" },
        { n: "-35%", l: "Detection Time" }
      ],
      points: [
        "Led penetration tests and red team exercises that identified and addressed vulnerabilities across the organisation, reducing overall risk exposure by <strong>40 percent</strong>",
        "Built and maintained custom firewall configurations and deployed a <strong>Snort-based intrusion detection system</strong> to strengthen the network perimeter against external threats",
        "Improved incident response procedures so the team could detect and contain breaches more quickly, cutting detection time by <strong>35 percent</strong> through better alert workflows and escalation paths",
        "Deployed and managed <strong>Splunk and ELK Stack SIEM platforms</strong>, giving the security team significantly clearer visibility across the environment and faster response times",
        "Worked with IT and compliance teams on regular security audits to help the organisation meet <strong>ISO/IEC 27001</strong> requirements"
      ]
    },
    {
      role: "Cybersecurity Analyst",
      company: "FemTech Information Technology Ltd · Kwara State, Nigeria",
      period: "March 2021 to February 2023",
      badge: "CYBER",
      badgeClass: "bcyber",
      kpis: [
        { n: "-50%", l: "Response Time" },
        { n: "2", l: "Frameworks Audited" }
      ],
      points: [
        "Built <strong>Python automation scripts</strong> that took over log analysis tasks previously done by hand, cutting incident response time by <strong>50 percent</strong> and freeing the team for higher-value work",
        "Reviewed and hardened cloud security settings across <strong>AWS and Azure</strong>, fixing misconfigurations and access control gaps before they could be reached from the outside",
        "Ran security audits against <strong>ISO 27001 and NIST frameworks</strong>, finding and resolving compliance gaps proactively rather than waiting for an external audit to surface them",
        "Implemented multi-factor authentication and encryption across cloud services, improving data protection for the business and reducing reliance on password-only access",
        "Collaborated with cross-functional teams on vulnerability assessments, ensuring identified weaknesses were patched in good time rather than sitting on a list"
      ]
    },
    {
      role: "Network Security Intern",
      company: "Aero Contractors of Nigeria, Lagos, Nigeria",
      period: "February 2017 to October 2019",
      badge: "NETWORK",
      badgeClass: "bit",
      kpis: [
        { n: "+20%", l: "Network Uptime" }
      ],
      points: [
        "Set up and maintained <strong>Cisco routers, Fortinet firewalls and VPN configurations</strong> to keep the enterprise network running securely and reliably across the organisation",
        "Applied DDoS mitigation techniques that stabilised the network and pushed system uptime up by <strong>20 percent</strong>, reducing disruption to business operations",
        "Used <strong>Wireshark</strong> for real-time packet analysis, helping the team catch anomalies early and respond before small network issues turned into significant incidents",
        "Contributed to the design and implementation of secure network architectures that made unauthorised access attempts significantly harder to execute successfully",
        "Monitored network traffic and security logs daily to support proactive incident management and keep the team aware of anything out of the ordinary"
      ]
    }
  ];

  return (
    <section className="sec bg-[var(--surface)]" id="experience">
      <div className="wrap">
        <motion.div 
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.65 }}
          className="slabel inline-flex items-center gap-3 font-mono text-[0.62rem] text-[var(--lime)] tracking-[0.22em] uppercase mb-5"
        >
          <span className="w-8 h-px bg-[var(--lime)]" />
          Career History
        </motion.div>
        <motion.h2 
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="font-display text-[clamp(2.8rem,5vw,5rem)] leading-[0.95] tracking-[0.02em] mb-14 text-[var(--txt)]"
        >
          Where I Have Worked
        </motion.h2>

        <motion.div 
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="expwrap grid grid-cols-1 lg:grid-cols-[270px_1fr] gap-0"
        >
          <div className="exptabs border-b lg:border-b-0 lg:border-r border-[var(--line)] flex lg:flex-col overflow-x-auto lg:overflow-x-visible">
            {experiences.map((exp, i) => (
              <button 
                key={i}
                onClick={() => setActiveTab(i)}
                className={`etab px-7 py-5 text-left border-b-2 lg:border-b-0 lg:border-l-2 transition-all duration-200 whitespace-nowrap lg:whitespace-normal cursor-none ${
                  activeTab === i 
                    ? 'border-b-[var(--lime)] lg:border-b-0 lg:border-l-[var(--lime)] bg-[var(--limebg)] text-[var(--txt)]' 
                    : 'border-transparent text-[var(--dim)] hover:text-[var(--txt)] hover:bg-[var(--line)]'
                }`}
              >
                <div className="erole font-medium text-[0.82rem] mb-1">{exp.role}</div>
                <div className="eco text-[0.7rem] opacity-70">{exp.company.split(' · ')[0]}</div>
                <span className={`ebadge inline-block font-mono text-[0.53rem] px-2 py-0.5 mt-1.5 tracking-[0.1em] ${
                  exp.badgeClass === 'bcyber' ? 'bg-[var(--limebg)] text-[var(--lime)]' :
                  exp.badgeClass === 'bit' ? 'bg-[rgba(56,232,208,0.09)] text-[var(--cyan)]' :
                  'bg-[rgba(255,77,109,0.09)] text-[var(--red)]'
                }`}>
                  {exp.badge}
                </span>
              </button>
            ))}
          </div>

          <div className="epanels p-8 lg:p-12">
            {experiences.map((exp, i) => (
              <div key={i} className={`${activeTab === i ? 'block' : 'hidden'}`}>
                <div className="emeta font-mono text-[0.66rem] text-[var(--dim)] tracking-[0.1em] mb-3">{exp.period}</div>
                <h3 className="etitle font-display text-[2.6rem] tracking-[0.03em] leading-none mb-1 text-[var(--txt)]">{exp.role}</h3>
                <div className="ecompany text-[0.87rem] text-[var(--mid)] mb-8 pb-8 border-b border-[var(--line)]">{exp.company}</div>
                <ul className="epoints list-none flex flex-col gap-4">
                  {exp.points.map((p, idx) => (
                    <li key={idx} className="text-[0.87rem] text-[var(--mid)] pl-6 relative leading-[1.74]" dangerouslySetInnerHTML={{ __html: p }} />
                  ))}
                </ul>
                {exp.kpis && (
                  <div className="ekpis flex flex-wrap gap-8 mt-8 pt-8 border-t border-[var(--line)]">
                    {exp.kpis.map((kpi, idx) => (
                      <div key={idx}>
                        <div className="kpin font-display text-[2.2rem] text-[var(--lime)] leading-none">{kpi.n}</div>
                        <div className="kpil text-[0.62rem] tracking-[0.1em] uppercase text-[var(--dim)] mt-1">{kpi.l}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .epoints li::before {
          content: '▸';
          position: absolute;
          left: 0;
          color: var(--lime);
          font-size: 0.63rem;
          top: 0.22rem;
        }
      `}} />
    </section>
  );
}
