import { useState, useEffect, useRef } from 'react';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activeTab, setActiveTab] = useState(0);
  
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`;
        dotRef.current.style.top = `${e.clientY}px`;
      }
    };

    const animateRing = () => {
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.12;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = `${ringPos.current.x}px`;
        ringRef.current.style.top = `${ringPos.current.y}px`;
      }
      requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', handleMouseMove);
    const animId = requestAnimationFrame(animateRing);

    const handleMouseEnter = () => {
      if (dotRef.current) {
        dotRef.current.style.width = '18px';
        dotRef.current.style.height = '18px';
      }
      if (ringRef.current) {
        ringRef.current.style.width = '50px';
        ringRef.current.style.height = '50px';
      }
    };

    const handleMouseLeave = () => {
      if (dotRef.current) {
        dotRef.current.style.width = '10px';
        dotRef.current.style.height = '10px';
      }
      if (ringRef.current) {
        ringRef.current.style.width = '34px';
        ringRef.current.style.height = '34px';
      }
    };

    const interactiveElements = document.querySelectorAll('a, button, [role="button"], .etab');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    // Reveal animation
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const experienceData = [
    {
      role: "SOC Analyst",
      company: "Amdari · London",
      badge: "CURRENT",
      badgeClass: "bcyber",
      period: "February 2026 to Present",
      points: [
        "Monitor security alerts across multiple client environments every day using <strong>Splunk and the ELK Stack</strong>, triaging incidents and escalating those that need senior attention quickly and accurately",
        "Review logs, network traffic and endpoint data to separate genuine threats from false positives, work that requires both technical knowledge and calm, consistent judgement under pressure",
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
      company: "Paypoint Plc",
      badge: "IT SUPPORT",
      badgeClass: "bit",
      period: "March 2024 to September 2024",
      points: [
        "Owned the ticket queue in <strong>ServiceNow and Jira</strong>, keeping SLA targets on track and resolving the majority of issues at first contact without needing to escalate",
        "Provided technical support for Windows, macOS and mobile platforms both remotely and in person, covering hardware faults, software issues, application problems and connectivity failures",
        "Administered user accounts, group policies and access controls in <strong>Active Directory and Azure EntraID</strong> with GDPR compliance as a constant requirement, not an afterthought",
        "Used <strong>SCCM, Intune and Azure</strong> to manage the device estate, push software updates and improve overall system reliability across the organisation",
        "Wrote and maintained knowledge base articles that helped colleagues resolve common issues faster and gave end users the tools to self-serve where possible",
        "Spotted patterns in recurring incidents, brought them to the team's attention and contributed to process changes that reduced repeat contacts and unnecessary downtime."
      ],
      kpis: [
        { n: "ITIL", l: "Framework Applied" },
        { n: "High", l: "First Contact Resolution" }
      ]
    },
    {
      role: "Cyber Analyst Intern",
      company: "Hacksecure, UK",
      badge: "CYBER",
      badgeClass: "bcyber",
      period: "March 2025 to June 2025",
      points: [
        "Carried out <strong>penetration tests and vulnerability assessments</strong> on client systems, documenting every finding clearly so the remediation team could act without needing to ask follow-up questions",
        "Managed and secured Active Directory environments, setting up accounts, tightening permission boundaries and enforcing security policies to protect sensitive data",
        "Configured and monitored <strong>Snort IDS rules</strong> for real-time threat detection, improving detection accuracy progressively over the course of the placement",
        "Supported incident response by analysing logs, maintaining SIEM dashboards and writing clear initial investigation reports for senior analysts to pick up from",
        "Used <strong>Wireshark, Nessus and Burp Suite</strong> to carry out network and application security assessments alongside more experienced colleagues"
      ]
    },
    {
      role: "Student Ambassador",
      company: "Edinburgh Napier University, UK",
      badge: "COMMS",
      badgeClass: "bit",
      period: "November 2024 to November 2025",
      points: [
        "Acted as a genuine point of contact for prospective students, answering honest questions about admissions, course content and what life in the UK actually looks like day to day",
        "Delivered presentations at open days, university fairs and industry events, speaking to over <strong>500 prospective students and their families</strong> across the year",
        "Talked through cybersecurity career paths and current industry trends in a way that resonated, contributing to an <strong>18 percent increase in follow-up session attendance</strong> for tech programmes",
        "Supported international students with academic questions and cultural adjustment throughout their studies, helping retention rates stay strong across the cohort",
        "Represented the university at conferences and networking events, raising the profile of its cybersecurity and technology programmes with industry professionals"
      ],
      kpis: [
        { n: "500+", l: "Students Reached" },
        { n: "+18%", l: "Follow-up Attendance" }
      ]
    },
    {
      role: "Customer Service Rep",
      company: "William Hill, Edinburgh, UK",
      badge: "CX",
      badgeClass: "bcx",
      period: "September 2024 to February 2026",
      points: [
        "Handled customer queries across live chat, phone and email, resolving problems accurately and within agreed response times while keeping a calm and professional tone throughout",
        "Contributed to a <strong>20 percent increase in team satisfaction ratings</strong> by focusing on genuine first-contact resolution rather than closing tickets and moving on",
        "Reduced repeat contacts by <strong>25 percent</strong> by identifying the root causes of common problems and working with other departments to fix them properly",
        "Explained account features and technical issues in plain, accessible language, which made it easier for customers to understand their options and take action without frustration",
        "Kept records accurate and fed useful insights from customer interactions back into team briefings to support ongoing service improvements"
      ],
      kpis: [
        { n: "+20%", l: "Satisfaction Rating" },
        { n: "-25%", l: "Repeat Contacts" }
      ]
    },
    {
      role: "Cybersecurity Analyst",
      company: "DOTS ICT · Nigeria",
      badge: "CYBER",
      badgeClass: "bcyber",
      period: "March 2023 to February 2024",
      points: [
        "Led penetration tests and red team exercises that identified and addressed vulnerabilities across the organisation, reducing overall risk exposure by <strong>40 percent</strong>",
        "Built and maintained custom firewall configurations and deployed a <strong>Snort-based intrusion detection system</strong> to strengthen the network perimeter against external threats",
        "Improved incident response procedures so the team could detect and contain breaches more quickly, cutting detection time by <strong>35 percent</strong> through better alert workflows and escalation paths",
        "Deployed and managed <strong>Splunk and ELK Stack SIEM platforms</strong>, giving the security team significantly clearer visibility across the environment and faster response times",
        "Worked with IT and compliance teams on regular security audits to help the organisation meet <strong>ISO/IEC 27001</strong> requirements"
      ],
      kpis: [
        { n: "-40%", l: "Risk Exposure" },
        { n: "-35%", l: "Detection Time" }
      ]
    },
    {
      role: "Cybersecurity Analyst",
      company: "FemTech IT · Nigeria",
      badge: "CYBER",
      badgeClass: "bcyber",
      period: "March 2021 to February 2023",
      points: [
        "Built <strong>Python automation scripts</strong> that took over log analysis tasks previously done by hand, cutting incident response time by <strong>50 percent</strong> and freeing the team for higher-value work",
        "Reviewed and hardened cloud security settings across <strong>AWS and Azure</strong>, fixing misconfigurations and access control gaps before they could be reached from the outside",
        "Ran security audits against <strong>ISO 27001 and NIST frameworks</strong>, finding and resolving compliance gaps proactively rather than waiting for an external audit to surface them",
        "Implemented multi-factor authentication and encryption across cloud services, improving data protection for the business and reducing reliance on password-only access",
        "Collaborated with cross-functional teams on vulnerability assessments, ensuring identified weaknesses were patched in good time rather than sitting on a list"
      ],
      kpis: [
        { n: "-50%", l: "Response Time" },
        { n: "2", l: "Frameworks Audited" }
      ]
    },
    {
      role: "Network Security Intern",
      company: "Aero Contractors of Nigeria, Lagos, Nigeria",
      badge: "NETWORK",
      badgeClass: "bit",
      period: "February 2017 to October 2019",
      points: [
        "Set up and maintained <strong>Cisco routers, Fortinet firewalls and VPN configurations</strong> to keep the enterprise network running securely and reliably across the organisation",
        "Applied DDoS mitigation techniques that stabilised the network and pushed system uptime up by <strong>20 percent</strong>, reducing disruption to business operations",
        "Used <strong>Wireshark</strong> for real-time packet analysis, helping the team catch anomalies early and respond before small network issues turned into significant incidents",
        "Contributed to the design and implementation of secure network architectures that made unauthorised access attempts significantly harder to execute successfully",
        "Monitored network traffic and security logs daily to support proactive incident management and keep the team aware of anything out of the ordinary"
      ],
      kpis: [
        { n: "+20%", l: "Network Uptime" }
      ]
    }
  ];

  return (
    <>
      <div id="dot" ref={dotRef}></div>
      <div id="ring" ref={ringRef}></div>

      <nav>
        <a href="#" className="logo">CYBERNUEL</a>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#competencies">Skills</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#certifications">Certs</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <div className="nav-right">
          <button className="mode-btn" onClick={toggleTheme}>
            <span id="micon">{theme === 'dark' ? '☀️' : '🌙'}</span>
            <span id="mlabel">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
          <a href="mailto:m33tdamilare@gmail.com" className="hire">Hire Me</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hbg">
          <div className="hgrid"></div>
          <div className="hvline"></div>
          <div className="hglow1"></div>
          <div className="hglow2"></div>
        </div>
        <div className="hleft">
          <div className="eyebrow">SOC Analyst &nbsp;·&nbsp; Cybersecurity &nbsp;·&nbsp; IT Professional</div>
          <h1>Emmanuel D.<span>ADEGBITE</span></h1>
          <div className="handle">// Cybernuel &nbsp;·&nbsp; London, United Kingdom</div>
          <p className="herobio">
            <strong>Six years of keeping systems secure, users supported and teams moving forward.</strong> I work as a SOC Analyst at Amdari in London, monitoring threats across client environments every day. I bring technical depth and the ability to explain what is happening clearly to anyone in the room, whether they are an engineer or a director.
          </p>
          <div className="herobtns">
            <a href="#contact" className="bp">Let's Talk →</a>
            <a href="#experience" className="bs">View My Work</a>
          </div>
        </div>
        <div className="hright">
          <div className="hrightinner">
            <div className="statgrid">
              <div className="stat"><div className="statn">6+</div><div className="statl">Years in IT and Security</div></div>
              <div className="stat"><div className="statn">12</div><div className="statl">Active Certifications</div></div>
              <div className="stat"><div className="statn">MSc</div><div className="statl">Cybersecurity, Edinburgh Napier University</div></div>
              <div className="stat"><div className="statn">UK</div><div className="statl">London, Open to Relocation</div></div>
            </div>
            <div className="pills">
              <span className="pill">CompTIA Security+</span>
              <span className="pill">CompTIA CySA+</span>
              <span className="pill">SC-200</span>
              <span className="pill">AZ-900</span>
              <span className="pill">Cisco Ethical Hacker</span>
              <span className="pill">Qualys VMDR</span>
            </div>
          </div>
        </div>
        <div className="scrollcue"><div className="sline"></div>Scroll to explore</div>
      </section>

      <div className="ticker">
        <div className="ttrack">
          <span className="ti">SOC ANALYST</span><span className="ti ts">✦</span>
          <span className="ti">THREAT HUNTING</span><span className="ti ts">✦</span>
          <span className="ti">INCIDENT RESPONSE</span><span className="ti ts">✦</span>
          <span className="ti">PENETRATION TESTING</span><span className="ti ts">✦</span>
          <span className="ti">SIEM · SPLUNK · ELK</span><span className="ti ts">✦</span>
          <span className="ti">SERVICE DESK · ITIL</span><span className="ti ts">✦</span>
          <span className="ti">ACTIVE DIRECTORY</span><span className="ti ts">✦</span>
          <span className="ti">AZURE CLOUD SECURITY</span><span className="ti ts">✦</span>
          <span className="ti">SOC ANALYST</span><span className="ti ts">✦</span>
          <span className="ti">THREAT HUNTING</span><span className="ti ts">✦</span>
          <span className="ti">INCIDENT RESPONSE</span><span className="ti ts">✦</span>
          <span className="ti">PENETRATION TESTING</span><span className="ti ts">✦</span>
          <span className="ti">SIEM · SPLUNK · ELK</span><span className="ti ts">✦</span>
          <span className="ti">SERVICE DESK · ITIL</span><span className="ti ts">✦</span>
          <span className="ti">ACTIVE DIRECTORY</span><span className="ti ts">✦</span>
          <span className="ti">AZURE CLOUD SECURITY</span><span className="ti ts">✦</span>
        </div>
      </div>

      <section className="sec" id="about">
        <div className="wrap">
          <div className="aboutgrid">
            <div className="aboutcopy reveal">
              <div className="slabel">Who I Am</div>
              <h2>The person<br />behind the screen</h2>
              <p className="dropcap">My name is Emmanuel Damilare Adegbite and most people in the industry know me as <strong>Cybernuel</strong>. I got into technology because I genuinely wanted to understand how things work and, more importantly, how they can go wrong. That curiosity pulled me toward security, where understanding the attacker's perspective turns out to be one of the most useful skills a defender can have.</p>
              <p>I started my career in Nigeria, working across cybersecurity and network security for several years before coming to the UK to complete my <strong>MSc in Cybersecurity at Edinburgh Napier University</strong>. That move sharpened a lot of things, not just technically, but in terms of how I collaborate in cross-functional teams, how I communicate under pressure and how I translate complex findings into language that actually helps people make decisions.</p>
              <p>Today I work at <strong>Amdari in London as a SOC Analyst</strong>, where I monitor security events, investigate alerts and respond to incidents across multiple client environments. It is fast-paced, detail-heavy work and I find it genuinely rewarding. Outside of that I keep building, tools, labs, simulations, because the threat landscape does not stand still and neither does my learning.</p>
              <p>One thing that sets me apart is that I move comfortably between technical and non-technical audiences. I can walk an engineer through a MITRE ATT&CK-based investigation and then turn around and explain exactly what happened and what it means to someone who has never opened a terminal. That gap between technical depth and human clarity is something I have worked hard to close.</p>
              <div className="pullquote">
                <p>"I want to work somewhere that treats security as a core part of how they operate, not an afterthought. Whether the role is in a SOC, on a service desk or somewhere in between, I bring the same level of care and attention to every environment I work in."</p>
              </div>
            </div>
            <div className="metameta reveal d1">
              <div className="mcard"><div className="micon">📍</div><div><div className="mlabel">Location</div><div className="mval">London, United Kingdom</div></div></div>
              <div className="mcard"><div className="micon">💼</div><div><div className="mlabel">Current Role</div><div className="mval">SOC Analyst at Amdari, London</div></div></div>
              <div className="mcard"><div className="micon">🎓</div><div><div className="mlabel">Education</div><div className="mval">MSc Cybersecurity, Edinburgh Napier University</div></div></div>
              <div className="mcard"><div className="micon">⏱</div><div><div className="mlabel">Total Experience</div><div className="mval">6 years across cybersecurity, IT support and network security</div></div></div>
              <div className="mcard"><div className="micon">🗣</div><div><div className="mlabel">Communication</div><div className="mval">Technical depth with the ability to explain clearly to any audience</div></div></div>
              <div className="mcard"><div className="micon">✉️</div><div><div className="mlabel">Email</div><div className="mval">m33tdamilare@gmail.com</div></div></div>
              <div className="mcard"><div className="micon">📱</div><div><div className="mlabel">Phone</div><div className="mval">+44 7827 192714</div></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" id="competencies">
        <div className="wrap">
          <div className="slabel reveal">What I Bring</div>
          <h2 className="reveal">Core Competencies</h2>
          <div className="cgrid reveal">
            <div className="ccard c1">
              <div className="cicon">🛡️</div>
              <div className="ctitle">Cybersecurity Operations</div>
              <p className="cbody">Most of my career has been security work, monitoring threats, investigating incidents and testing defences before attackers find them. I know how attackers think because I have simulated their techniques in controlled environments, and I bring that offensive mindset into every defensive task I take on.</p>
              <ul className="clist">
                <li>Security Operations Centre monitoring and daily alert triage</li>
                <li>Incident detection, response, containment and post-incident reporting</li>
                <li>Threat hunting using MITRE ATT&CK techniques</li>
                <li>SIEM platforms including Splunk and the ELK Stack used daily</li>
                <li>Penetration testing and vulnerability assessment across systems and applications</li>
                <li>Network security and IDS/IPS management using Snort</li>
                <li>Packet analysis with Wireshark and scanning with Nessus and Burp Suite</li>
                <li>Firewall rule management and security policy configuration</li>
                <li>Threat intelligence gathering and indicator of compromise identification</li>
                <li>Red team exercises and risk reduction across enterprise environments</li>
              </ul>
            </div>
            <div className="ccard c2">
              <div className="cicon">💻</div>
              <div className="ctitle">IT Support and Infrastructure</div>
              <p className="cbody">Good security only works when the underlying IT environment is well understood. My time as a Service Desk Analyst at Paypoint gave me hands-on experience with endpoint management, user administration and first-contact technical support. That background makes me a more rounded security professional because I understand the environment I am protecting.</p>
              <ul className="clist">
                <li>Service desk and ITIL-aligned ticket management with SLA ownership</li>
                <li>Active Directory and Azure EntraID user and group administration</li>
                <li>Endpoint management via Microsoft Intune, SCCM and MDM</li>
                <li>Windows, macOS and Linux support in hybrid environments</li>
                <li>Remote troubleshooting and first-contact resolution</li>
                <li>Hardware, software, networking and application fault resolution</li>
                <li>Knowledge base creation and process documentation</li>
                <li>TCP/IP, DNS, DHCP and VPN configuration and troubleshooting</li>
                <li>GDPR compliance throughout user administration and data access</li>
                <li>Identifying recurring issues and driving process improvements</li>
              </ul>
            </div>
            <div className="ccard c3">
              <div className="cicon">☁️</div>
              <div className="ctitle">Cloud, Compliance and Communication</div>
              <p className="cbody">Security does not exist in isolation. I have worked across cloud platforms, contributed to compliance programmes and presented findings to both technical and non-technical audiences. Getting things done in a modern organisation means being able to do all three without losing accuracy or clarity along the way.</p>
              <ul className="clist">
                <li>Microsoft Azure and AWS cloud security architecture and hardening</li>
                <li>Azure Monitor, Azure AD and cloud access control management</li>
                <li>Microsoft Defender for Endpoint and Microsoft Sentinel</li>
                <li>ISO/IEC 27001 and NIST Cybersecurity Framework auditing</li>
                <li>GDPR compliance and data protection controls</li>
                <li>Security reporting and stakeholder dashboards for non-technical leaders</li>
                <li>Python and PowerShell scripting for security automation</li>
                <li>Bash scripting for log analysis and workflow automation</li>
                <li>Root cause analysis and evidence-based process improvement</li>
                <li>Explaining technical security findings in plain, accessible language</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" id="experience">
        <div className="wrap">
          <div className="slabel reveal">Career History</div>
          <h2 className="reveal">Where I Have Worked</h2>
          <div className="expwrap reveal">
            <div className="exptabs" id="exptabs">
              {experienceData.map((exp, i) => (
                <div 
                  key={i} 
                  className={`etab ${activeTab === i ? 'on' : ''}`} 
                  onClick={() => setActiveTab(i)}
                >
                  <div className="erole">{exp.role}</div>
                  <div className="eco">{exp.company}</div>
                  <span className={`ebadge ${exp.badgeClass}`}>{exp.badge}</span>
                </div>
              ))}
            </div>
            <div id="epanels">
              {experienceData.map((exp, i) => (
                <div key={i} className={`epanel ${activeTab === i ? 'on' : ''}`}>
                  <div className="emeta">{exp.period}</div>
                  <div className="etitle">{exp.role}</div>
                  <div className="ecompany">{exp.company}</div>
                  <ul className="epoints">
                    {exp.points.map((p, pi) => (
                      <li key={pi} dangerouslySetInnerHTML={{ __html: p }} />
                    ))}
                  </ul>
                  {exp.kpis && (
                    <div className="ekpis">
                      {exp.kpis.map((kpi, ki) => (
                        <div key={ki}>
                          <div className="kpin">{kpi.n}</div>
                          <div className="kpil">{kpi.l}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sec" id="skills">
        <div className="wrap">
          <div className="slabel reveal">Technical Toolkit</div>
          <h2 className="reveal">Skills and Tools</h2>
          <p className="skintro reveal">These are the tools and technologies I work with on a regular basis. Most of them appear here because I use them week to week, not because they looked good on a list. I can talk through any of them clearly, explain what they do in plain English and point to where I have applied them in a real environment.</p>
          <div className="skcols reveal">
            <div>
              <div className="sktitle">Threat Detection and SOC</div>
              {["Splunk SIEM", "ELK Stack (Elasticsearch, Logstash, Kibana)", "MITRE ATT&CK Framework", "Snort IDS and IPS", "Wireshark Packet Analysis", "Nessus Vulnerability Scanner", "Burp Suite", "Qualys VMDR", "Threat Intelligence and IOC Analysis", "Log Analysis and Correlation"].map(s => (
                <div key={s} className="skitem"><span>{s}</span><span className="skdot"></span></div>
              ))}
            </div>
            <div>
              <div className="sktitle">IT Support and Endpoints</div>
              {["Active Directory", "Azure EntraID", "Microsoft Intune", "SCCM and MDM", "ServiceNow", "Jira with ITIL Practices", "Windows, macOS and Linux", "Remote Support and Diagnostics", "TCP/IP, DNS, DHCP and VPN", "Hardware and Software Troubleshooting"].map(s => (
                <div key={s} className="skitem"><span>{s}</span><span className="skdot"></span></div>
              ))}
            </div>
            <div>
              <div className="sktitle">Cloud and Infrastructure</div>
              {["Microsoft Azure", "Amazon Web Services", "Azure Monitor and Logging", "Microsoft Defender for Endpoint", "Microsoft Sentinel", "Fortinet Firewalls", "Cisco Routing and Switching", "Infrastructure as Code", "Multi-tenant Cloud Architecture", "Cloud Access Control and Hardening"].map(s => (
                <div key={s} className="skitem"><span>{s}</span><span className="skdot"></span></div>
              ))}
            </div>
            <div>
              <div className="sktitle">Scripting, Compliance and Comms</div>
              {["Python", "PowerShell", "Bash", "YARA Rules and Malware Detection", "Hashcat and John the Ripper", "ISO/IEC 27001", "NIST Cybersecurity Framework", "GDPR and Data Protection", "Security Reporting for Non-technical Audiences", "Root Cause Analysis and Documentation"].map(s => (
                <div key={s} className="skitem"><span>{s}</span><span className="skdot"></span></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sec" id="certifications">
        <div className="wrap">
          <div className="slabel reveal">Qualifications</div>
          <h2 className="reveal">Certifications</h2>
          <p className="certintro reveal">I hold twelve active certifications across security operations, cloud computing, penetration testing and vulnerability management. I pursue them because they keep my knowledge current and independently verified, and because the exams themselves force you to fill in gaps you did not know were there.</p>
          <div className="certgrid reveal">
            {[
              { i: "Microsoft", n: "SC-200 Security Operations Analyst", d: "Oct 2025" },
              { i: "Microsoft", n: "AZ-900 Azure Fundamentals", d: "Oct 2025" },
              { i: "CompTIA", n: "CySA+ CS0-003 Cybersecurity Analyst", d: "Aug 2025" },
              { i: "CompTIA", n: "Security+ SY0-701", d: "Jul 2025" },
              { i: "Cisco", n: "Junior Cybersecurity Analyst", d: "Jun 2025" },
              { i: "Qualys", n: "Vulnerability Management and Detection Response", d: "May 2025" },
              { i: "Qualys", n: "Response and Patch Management", d: "Apr 2025" },
              { i: "arcX", n: "Cyber Threat Intelligence Analyst", d: "Mar 2025" },
              { i: "Cisco", n: "Ethical Hacker", d: "Feb 2025" },
              { i: "LetsDefend", n: "SOC Member and Threat Analyst", d: "Jan 2025" },
              { i: "edX", n: "Foundations of Cybersecurity", d: "Feb 2024" },
              { i: "AltSchool Africa", n: "Cloud Security", d: "Jan 2023" }
            ].map((c, i) => (
              <div key={i} className="cert">
                <div className="cissuer">{c.i}</div>
                <div className="cname">{c.n}</div>
                <div className="cdate">{c.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="projects">
        <div className="wrap">
          <div className="slabel reveal">Work Samples</div>
          <h2 className="reveal">Projects and Labs</h2>
          <div className="projgrid reveal">
            <div className="proj">
              <div className="pnum">01</div>
              <div className="picon">☁️</div>
              <div className="pname">Azure SaaS Cyber Platform</div>
              <div className="pdesc">Designed and built a multi-tenant SaaS cybersecurity platform on Microsoft Azure from scratch. I set up Azure AD authentication, managed tenant access controls, automated deployment using Infrastructure as Code and integrated Azure Monitor so that security events were always visible and actionable. The goal was to build something that could scale across multiple clients without the security model breaking down as it grew.</div>
              <div className="ptags"><span className="ptag">Azure</span><span className="ptag">Azure AD</span><span className="ptag">Infrastructure as Code</span><span className="ptag">Multi-tenant</span><span className="ptag">Azure Monitor</span></div>
            </div>
            <div className="proj">
              <div className="pnum">02</div>
              <div className="picon">🔧</div>
              <div className="pname">Security Tooling Suite</div>
              <div className="pdesc">Built a collection of practical offensive and defensive security tools in Python and Bash. These include a web vulnerability scanner, an SSH brute forcer, a subdomain enumerator called Subhunter and a password cracking lab using Hashcat and John the Ripper. These were built to learn by doing, understanding exactly how attacks work in practice so I can defend against them with more confidence and precision.</div>
              <div className="ptags"><span className="ptag">Python</span><span className="ptag">Bash</span><span className="ptag">Hashcat</span><span className="ptag">OSINT</span><span className="ptag">Web Security</span></div>
              <a href="https://github.com/cybernuel" target="_blank" className="plink">View on GitHub →</a>
            </div>
            <div className="proj">
              <div className="pnum">03</div>
              <div className="picon">📡</div>
              <div className="pname">Network and Wireless Security Labs</div>
              <div className="pdesc">Set up controlled lab environments to simulate real-world attack scenarios and study how defences respond in practice. This included a Wi-Fi deauthentication lab and a Snort-based IDS configured to detect intrusions in real time. The aim was to understand what network attacks actually look like from the defender's side, what shows up in the logs, how quickly alerts fire and where the detection gaps tend to be.</div>
              <div className="ptags"><span className="ptag">Snort IDS</span><span className="ptag">Wireless Security</span><span className="ptag">Network Defence</span><span className="ptag">Lab Environment</span></div>
            </div>
            <div className="proj">
              <div className="pnum">04</div>
              <div className="picon">🎯</div>
              <div className="pname">Threat Simulation and Forensics</div>
              <div className="pdesc">Built a set of threat simulation tools to study attacker techniques at close range. These include a ransomware simulator, a phishing lab and an OTP bypass demonstration. On the defensive side I developed a log analyser, a YARA-based malware detector and a honeypot system for observing malicious activity in a controlled setting. All of the source code is publicly available on GitHub for anyone who wants to dig into how it works.</div>
              <div className="ptags"><span className="ptag">YARA</span><span className="ptag">Honeypot</span><span className="ptag">Phishing Lab</span><span className="ptag">Log Analysis</span><span className="ptag">Malware Research</span></div>
              <a href="https://github.com/cybernuel" target="_blank" className="plink">View on GitHub →</a>
            </div>

            <div className="proj">
            <div className="pnum">05</div>
            <div className="picon">🛡️</div>
            <div className="pname">Threat Hunting and Incident Analysis with Microsoft Sentinel</div>
            <div className="pdesc">
              Performed hands-on threat hunting and incident analysis using Microsoft Sentinel in a simulated enterprise environment. 
              Focused on analysing identity, email and network activity to identify suspicious behaviour and understand how potential compromises unfold across systems.
              
              Investigated multiple security incidents including malicious inbox rule creation, affected user accounts, network beacon-like activity and repeated sign-in attempts against disabled accounts. 
              Rather than treating alerts in isolation, I correlated events across different data sources to build a clearer picture of attacker behaviour.
              
              Applied a behaviour-driven approach inspired by MITRE ATT&CK to move beyond raw logs and focus on how attackers operate within an environment. 
              This project strengthened my ability to connect signals, investigate incidents and think like a SOC analyst.
            </div>
            <div className="ptags">
              <span className="ptag">Microsoft Sentinel</span>
              <span className="ptag">Threat Hunting</span>
              <span className="ptag">Incident Analysis</span>
              <span className="ptag">Log Analysis</span>
              <span className="ptag">MITRE ATT&CK</span>
              <span className="ptag">KQL</span>
            </div>
            <a href="https://github.com/cybernuel" target="_blank" className="plink">View on GitHub →</a>
          </div>
            
          </div>
        </div>
      </section>

      <section className="sec" id="education">
        <div className="wrap">
          <div className="slabel reveal">Academic Background</div>
          <h2 className="reveal">Education</h2>
          <div className="edugrid reveal">
            <div className="educard">
              <div className="edudeg">MSc Cybersecurity</div>
              <div className="edusch">Edinburgh Napier University</div>
              <div className="eduyear">March 2024 to October 2025 · Edinburgh, UK</div>
              <div className="edunote">Postgraduate study covering threat intelligence, network security, digital forensics, secure software development and security management. Included substantial hands-on lab work alongside the academic research and gave me a structured way to deepen knowledge I had already been building in practice for several years.</div>
            </div>
            <div className="educard">
              <div className="edudeg">B.Eng. Computer Engineering</div>
              <div className="edusch">University of Ilorin</div>
              <div className="eduyear">August 2015 to February 2021 · Kwara State, Nigeria</div>
              <div className="edunote">Undergraduate degree covering hardware systems, software engineering, networking, embedded systems and computer architecture. Built the technical foundation I have been expanding on ever since and gave me a genuine appreciation for how computing systems work at every level.</div>
            </div>
            <div className="educard">
              <div className="edudeg">National Diploma in Computer Science</div>
              <div className="edusch">Gateway Polytechnic</div>
              <div className="eduyear">February 2013 to July 2015 · Ogun State, Nigeria</div>
              <div className="edunote">Foundation programme in computer science covering programming, database management, networking fundamentals and systems analysis. This is where an interest in computers first became something serious and pointed me toward a career in technology.</div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" style={{ padding: 0 }}>
        <div className="contactgrid">
          <div className="cleft">
            <div className="slabel">Get in Touch</div>
            <h2 style={{ marginBottom: '1.5rem' }}>Let's work<br />together.</h2>
            <p>I am open to roles in cybersecurity, IT support and service desk across the UK. If you want someone who can do the technical work and explain it clearly to anyone in the room, I would be glad to have a conversation.</p>
            <a href="mailto:m33tdamilare@gmail.com" className="binv">Send me an email →</a>
          </div>
          <div className="cright">
            <a href="mailto:m33tdamilare@gmail.com" className="clink">
              <div className="cicon">✉️</div>
              <div><div className="clinklabel">Email</div><div className="clinkval">m33tdamilare@gmail.com</div></div>
            </a>
            <a href="tel:+447827192714" className="clink">
              <div className="cicon">📞</div>
              <div><div className="clinklabel">Phone</div><div className="clinkval">+44 7827 192714</div></div>
            </a>
            <a href="https://github.com/cybernuel" target="_blank" className="clink">
              <div className="cicon">💻</div>
              <div><div className="clinklabel">GitHub</div><div className="clinkval">github.com/cybernuel</div></div>
            </a>
            <a href="https://www.linkedin.com/in/thedamilare" target="_blank" className="clink">
              <div className="cicon">🔗</div>
              <div><div className="clinklabel">LinkedIn</div><div className="clinkval">LinkedIn.com/in/thedamilare</div></div>
            </a>
          </div>
        </div>
      </section>

      <footer>
        <div className="flogo">CYBERNUEL</div>
        <div className="fcopy">© {new Date().getFullYear()} Emmanuel D. · All rights reserved</div>
      </footer>
    </>
  );
}
