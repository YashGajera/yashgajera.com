import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, ExternalLink } from 'lucide-react';

const awards = [
  {
    title: 'Walmart Tech>FWD Award',
    description: 'Approved by the CTO, the highest engineering award at Walmart Global Tech - 2025'
  },
  {
    title: 'Walmart Global Tech Excellence Award',
    description: 'Awarded by Executive Vice President for Innovation and Collaboration - 2022'
  }
];

const publications = [
  {
    title: 'walmartlabs/cookie-cutter',
    description: 'Open-source framework for event-sourcing microservices adopted across Walmart SVS Org.',
    url: 'https://github.com/walmartlabs/cookie-cutter'
  },
  {
    title: 'Technical Reviewer for Packt Publication',
    description: 'Getting Started Python and Raspberry Pi, ISBN: 9781783551590',
    url: 'https://www.packtpub.com/product/getting-started-with-python-and-raspberry-pi/9781783551590'
  },
  {
    title: 'Research Publication',
    description: 'Soil Moisture Measurement Using Gypsum Block Sensor, ADIT, ISSN: 0973-3663 (2015)'
  }
];

const AwardsPublications = () => {
  return (
    <section className="container" id="awards">
      <div className="grid grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-2" style={{ marginBottom: '2rem' }}>
            <Award className="text-gradient" size={32} style={{ color: 'var(--accent-primary)' }} />
            <h2 style={{ margin: 0 }} className="text-gradient">Awards</h2>
          </div>
          <div className="flex flex-col gap-4">
            {awards.map((award, index) => (
              <div key={index} className="glass-card" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>{award.title}</h3>
                <p style={{ margin: 0, fontSize: '0.95rem' }}>{award.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-2" style={{ marginBottom: '2rem' }}>
            <BookOpen className="text-gradient" size={32} style={{ color: 'var(--accent-secondary)' }} />
            <h2 style={{ margin: 0 }} className="text-gradient">Publications</h2>
          </div>
          <div className="flex flex-col gap-4">
            {publications.map((pub, index) => (
              <div key={index} className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <h3 style={{ fontSize: '1.1rem', margin: 0, color: 'var(--text-primary)' }}>{pub.title}</h3>
                  {pub.url && (
                    <a href={pub.url} target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s ease' }} onMouseOver={e => e.currentTarget.style.color = 'var(--accent-secondary)'} onMouseOut={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
                <p style={{ margin: 0, fontSize: '0.95rem' }}>{pub.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AwardsPublications;
