import { motion } from 'framer-motion';

export function Contact() {
  return (
    <section id="contact" className="py-24 px-6 md:px-16 bg-[var(--ink)] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(56,232,208,0.05)_0%,transparent_70%)]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="font-mono text-[0.65rem] text-cyber-lime tracking-[0.2em] uppercase mb-4 flex items-center gap-3">
              <div className="w-8 h-px bg-cyber-lime" />
              Get In Touch
            </div>
            <h2 className="font-display text-6xl md:text-8xl tracking-tight text-[var(--txt)] mb-8">LET'S BUILD SOMETHING SECURE</h2>
            <p className="text-[1.1rem] text-[var(--dim)] leading-relaxed mb-12 max-w-md">
              Currently open to new opportunities in <span className="text-cyber-cyan">SOC Analysis</span>, <span className="text-cyber-cyan">Incident Response</span>, and <span className="text-cyber-cyan">Cybersecurity Consulting</span>.
            </p>

            <div className="space-y-6">
              <a href="mailto:m33tdamilare@gmail.com" className="group flex items-center gap-6">
                <div className="w-12 h-12 rounded-full border border-[var(--line2)] flex items-center justify-center text-cyber-lime group-hover:bg-cyber-lime group-hover:text-[var(--ink)] transition-all">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div className="text-[0.65rem] font-mono text-[var(--dim)] uppercase tracking-widest mb-1">Email</div>
                  <div className="text-[1.1rem] text-[var(--txt)] font-medium">m33tdamilare@gmail.com</div>
                </div>
              </a>

              <a href="https://LinkedIn.com/in/thedamilare" target="_blank" className="group flex items-center gap-6">
                <div className="w-12 h-12 rounded-full border border-[var(--line2)] flex items-center justify-center text-cyber-lime group-hover:bg-cyber-lime group-hover:text-[var(--ink)] transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </div>
                <div>
                  <div className="text-[0.65rem] font-mono text-[var(--dim)] uppercase tracking-widest mb-1">LinkedIn</div>
                  <div className="text-[1.1rem] text-[var(--txt)] font-medium">in/thedamilare</div>
                </div>
              </a>
            </div>
          </div>

          <div className="bg-[var(--card)] border border-[var(--line)] p-8 md:p-12">
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[0.65rem] font-mono text-[var(--dim)] uppercase tracking-widest">Name</label>
                  <input type="text" className="w-full bg-[var(--ink)] border border-[var(--line2)] px-4 py-3 text-[var(--txt)] focus:outline-none focus:border-cyber-lime transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-[0.65rem] font-mono text-[var(--dim)] uppercase tracking-widest">Email</label>
                  <input type="email" className="w-full bg-[var(--ink)] border border-[var(--line2)] px-4 py-3 text-[var(--txt)] focus:outline-none focus:border-cyber-lime transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[0.65rem] font-mono text-[var(--dim)] uppercase tracking-widest">Subject</label>
                <input type="text" className="w-full bg-[var(--ink)] border border-[var(--line2)] px-4 py-3 text-[var(--txt)] focus:outline-none focus:border-cyber-lime transition-colors" placeholder="Project Inquiry" />
              </div>
              <div className="space-y-2">
                <label className="text-[0.65rem] font-mono text-[var(--dim)] uppercase tracking-widest">Message</label>
                <textarea rows={4} className="w-full bg-[var(--ink)] border border-[var(--line2)] px-4 py-3 text-[var(--txt)] focus:outline-none focus:border-cyber-lime transition-colors resize-none" placeholder="Your message here..."></textarea>
              </div>
              <button className="w-full py-4 bg-cyber-lime text-[var(--ink)] font-bold text-[0.8rem] tracking-[0.2em] uppercase hover:bg-[#d8ff3f] transition-all">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
