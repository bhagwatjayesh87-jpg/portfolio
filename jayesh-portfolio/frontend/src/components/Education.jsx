import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBookOpen } from 'react-icons/fi';

export default function Education() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section className="section" id="education" ref={ref}>
      <div className="section-header">
        <motion.p className="section-label" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}>Education</motion.p>
        <motion.h2 className="section-title" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}>
          Academic Journey
        </motion.h2>
        <div className="section-line" />
      </div>

      <div className="timeline">
        <motion.div
          className="timeline-item"
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="timeline-dot" />
          <div className="timeline-card glass-card">
            <h3><FiBookOpen style={{ color: 'var(--accent)', marginRight: 8 }} /> SVKM'S Institute of Technology, Dhule</h3>
            <p className="subtitle">Bachelor's Degree</p>
            <p className="period">Currently Pursuing</p>
            <p>CGPA: 7.5 — Focused on Computer Science, Software Development, and emerging technologies.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
