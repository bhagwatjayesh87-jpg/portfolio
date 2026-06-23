import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBriefcase } from 'react-icons/fi';

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section className="section" id="experience" ref={ref}>
      <div className="section-header">
        <motion.p className="section-label" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}>Experience</motion.p>
        <motion.h2 className="section-title" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}>
          Professional Journey
        </motion.h2>
        <div className="section-line" />
      </div>

      <div className="timeline">
        <motion.div className="timeline-item" initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3, duration: 0.6 }}>
          <div className="timeline-dot" />
          <div className="timeline-card glass-card">
            <h3><FiBriefcase style={{ color: 'var(--accent)', marginRight: 8 }} /> CodeSoft</h3>
            <p className="subtitle">Software Development Intern</p>
            <p className="period">Internship</p>
            <p>Gained hands-on experience in software development, working on real-world projects and collaborating with professional development teams to deliver quality solutions.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
