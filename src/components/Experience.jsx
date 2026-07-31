import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    company: 'Walmart Global Tech',
    role: 'Staff Software Engineer & Tech Lead',
    period: '2022 - Present',
    location: 'Hoboken, NJ',
    highlights: [
      'Own and lead end-to-end shrink avoidance initiatives delivering ~$1B in annual savings across ~7k store edge clusters.',
      'Lead and mentor 30+ software engineers and Data Scientists building real-time computer vision pipelines and AI platforms.',
      'Re-architected real-time video analytics pipelines using NVIDIA DeepStream, MediaMTX, MLflow, Prometheus and Grafana.',
      'Pioneered organizational adoption of MCP Tools, authored custom MCP servers and auto-remediation agents.'
    ]
  },
  {
    company: 'Walmart Global Tech',
    role: 'Senior Software Engineer & Tech Lead',
    period: 'DEC 2018 - 2022',
    location: 'Hoboken, NJ',
    highlights: [
      'Authored a significant chunk of the core codebase for the retail shrink avoidance platform (self-checkout miss-scan).',
      'Designed and built the foundational Entity Configuration System adopted organization-wide.',
      'Built an in-house Human In The Loop sampling and annotation platform for continuous ML model training.'
    ]
  },
  {
    company: 'S&A Technologies LLC',
    role: 'Software Developer',
    period: 'JAN 2017 – DEC 2018',
    location: 'Newark, NJ',
    highlights: [
      'Built full-stack web and mobile applications.',
      'Implemented custom NPM servers and CI/CD pipelines.'
    ]
  },
  {
    company: 'NJIT EDC / KNOWHEN',
    role: 'Software Engineer',
    period: 'MAR 2016 – JAN 2017',
    location: 'Newark, NJ',
    highlights: [
      'Developed full-stack e-commerce web applications, led mobile app development, and built automated shipping pipelines.'
    ]
  },
  {
    company: 'InsignEX',
    role: 'Embedded Software Engineer',
    period: 'AUG 2014 – NOV 2015',
    location: 'Gujarat, INDIA',
    highlights: [
      'Designed IoT hardware-software interfaces and firmware.',
      'Developed web dashboards using the Emoncms framework.'
    ]
  }
];

const Experience = () => {
  return (
    <section className="container" id="experience">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-gradient">Experience</h2>
        <div className="flex flex-col gap-6" style={{ marginTop: '3rem' }}>
          {experiences.map((exp, index) => (
            <motion.div 
              key={index} 
              className="glass-card"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex justify-between items-center" style={{ flexWrap: 'wrap', marginBottom: '1rem', gap: '1rem' }}>
                <div>
                  <h3 style={{ margin: 0, color: 'var(--text-primary)' }}>{exp.role}</h3>
                  <div style={{ color: 'var(--accent-primary)', fontWeight: 600, fontSize: '1.1rem', marginTop: '0.25rem' }}>{exp.company}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{exp.period}</div>
                  <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>{exp.location}</div>
                </div>
              </div>
              <ul style={{ listStyleType: 'none', padding: 0 }}>
                {exp.highlights.map((highlight, i) => (
                  <li key={i} style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                    <div style={{ marginTop: '8px', minWidth: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-secondary)', boxShadow: '0 0 8px var(--accent-secondary)', flexShrink: 0 }}></div>
                    <span style={{ color: 'var(--text-secondary)' }}>{highlight}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
