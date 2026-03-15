import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/src/lib/utils';

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

export function Section({ id, title, subtitle, children, className }: SectionProps) {
  return (
    <section id={id} className={cn("py-24 px-6 relative overflow-hidden", className)}>
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-2">
            <div className="h-px w-12 bg-cyber-cyan" />
            <span className="text-cyber-cyan font-mono text-sm tracking-widest uppercase">
              {subtitle || id}
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
            {title}
          </h2>
        </motion.div>
        {children}
      </div>
    </section>
  );
}
