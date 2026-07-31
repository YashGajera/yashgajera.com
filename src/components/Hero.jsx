import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ExternalLink } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Hero = () => {
  return (
    <section className="container flex flex-col items-center justify-center min-h-[90vh] text-center" style={{ paddingTop: '8rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-gradient" style={{ marginBottom: '1rem', fontSize: '1.2rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Staff Software Engineer & Tech Lead
        </h2>
        <h1 style={{ marginBottom: '2rem' }}>
          Hi, I'm Yash Gajera
        </h1>
        <p style={{ maxWidth: '800px', margin: '0 auto 3rem', fontSize: '1.25rem', lineHeight: '1.8' }}>
          Architecting large-scale distributed systems, real-time computer vision pipelines, and MLOps platforms. 
          Currently leading end-to-end shrink avoidance initiatives at Walmart Global Tech, delivering ~$1B in annual savings.
        </p>

        <div className="flex justify-center gap-4 flex-wrap">
          <a href="mailto:y.gajera92@gmail.com" className="btn btn-primary">
            <Mail size={20} />
            Contact Me
          </a>
          <a href="https://linkedin.com/in/ygajera" target="_blank" rel="noreferrer" className="btn btn-outline">
            <FaLinkedin size={20} />
            LinkedIn
          </a>
          <a href="https://github.com/yashgajera" target="_blank" rel="noreferrer" className="btn btn-outline">
            <FaGithub size={20} />
            GitHub
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
