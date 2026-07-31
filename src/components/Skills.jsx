import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  {
    category: 'Research & Applied Science',
    items: ['Experimentation & A/B Testing', 'Causal Inference', 'Survey Design & Analysis', 'Model-Assisted Sampling', 'Mixed-Methods Research', 'Annotation Quality Assurance', 'Evaluation Rubric Design', 'LLM & Agent Evaluation Frameworks']
  },
  {
    category: 'AI, Machine Learning & MLOps',
    items: ['GenAI', 'LLMs', 'VLMs (DINOv3)', 'GNNs', 'Transformers', 'Hugging Face', 'OD/OT', 'OpenCV', 'FFmpeg', 'MLflow', 'Kubeflow', 'FiftyOne', 'V7', 'Model Versioning & Drift Detection', 'NVIDIA DeepStream', 'MediaMTX', 'Edge AI Deployment']
  },
  {
    category: 'High-Performance Inference & Systems Computing',
    items: ['NVIDIA TensorRT', 'Triton Inference Server', 'ONNX Runtime', 'vLLM', 'CUDA/GPU Pipelines', 'Neural Network Quantization (INT8/FP16)', 'Asynchronous Data Loading', 'Multithreading & Parallel Processing']
  },
  {
    category: 'Agentic AI, GenAI & Tooling',
    items: ['MCP', 'Autonomous Remediation Agents', 'Tool & Function Calling Integration', 'RAG Architectures', 'On-Call & Incident Automation', 'Automated Root-Cause Analysis']
  },
  {
    category: 'Cloud, DevOps & Distributed Systems',
    items: ['Azure/AWS/GCP', 'Terraform', 'Cloud Object Storage (S3)', 'Kubernetes', 'Docker', 'Docker Compose', 'Jenkins', 'Puppet', 'CI/CD Pipelines', 'WebRTC', 'WebSockets', 'RTSP', 'Kafka', 'Event Sourcing', 'Microservices', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Apache Airflow', 'Prometheus', 'Grafana', 'Splunk', 'Event Ingestion Pipelines', 'System Telemetry']
  },
  {
    category: 'Languages & API Frameworks',
    items: ['Python', 'TypeScript', 'C++', 'SQL', 'React', 'React Native', 'NodeJS', 'GraphQL', 'gRPC', 'REST APIs']
  }
];

const Skills = () => {
  return (
    <section className="container" id="skills">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-gradient">Technical Skills</h2>
        <div className="grid grid-cols-2 gap-6" style={{ marginTop: '3rem' }}>
          {skills.map((skillGroup, index) => (
            <motion.div 
              key={index} 
              className="glass-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-primary)', fontSize: '1.2rem' }}>{skillGroup.category}</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {skillGroup.items.map((item, i) => (
                  <span 
                    key={i} 
                    style={{ 
                      background: 'rgba(59, 130, 246, 0.1)', 
                      color: 'var(--accent-primary)',
                      padding: '0.4rem 0.8rem', 
                      borderRadius: '20px', 
                      fontSize: '0.9rem',
                      border: '1px solid rgba(59, 130, 246, 0.2)'
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
