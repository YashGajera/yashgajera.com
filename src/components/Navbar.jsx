import React from 'react';
import { Download } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(10, 10, 15, 0.7)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--card-border)',
        padding: '1rem 0'
      }}
    >
      <div className="container flex justify-between items-center">
        <div style={{ fontWeight: 700, fontSize: '1.2rem', fontFamily: 'var(--font-heading)' }}>
          <span className="text-gradient">YG</span>
        </div>
        
        <a 
          href="/Yash_Gajera_Resume_2026.pdf" 
          download="Yash_Gajera_Resume_2026.pdf"
          className="btn btn-primary"
          style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
        >
          <Download size={16} />
          Download Resume
        </a>
      </div>
    </motion.header>
  );
};

export default Navbar;
