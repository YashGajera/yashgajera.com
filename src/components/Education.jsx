import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const Education = () => {
  return (
    <section className="container" id="education" style={{ paddingBottom: '8rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex items-center gap-2 justify-center" style={{ marginBottom: '3rem' }}>
          <GraduationCap className="text-gradient" size={32} style={{ color: 'var(--accent-primary)' }} />
          <h2 style={{ margin: 0 }} className="text-gradient">Education</h2>
        </div>
        
        <div className="glass-card" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h3 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
            New Jersey Institute of Technology
          </h3>
          <p style={{ fontSize: '1.1rem', color: 'var(--accent-primary)', marginBottom: '1rem', fontWeight: 500 }}>
            MS, Computer and Information Science
          </p>
          <div style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
            Class of 2017
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Education;
