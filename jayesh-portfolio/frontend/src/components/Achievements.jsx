import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiAward, FiStar } from 'react-icons/fi';

const achievements = [
  { icon: <FiStar />, title: 'Innovision Competition', desc: 'Participated in the Innovision Competition, showcasing innovative tech solutions and problem-solving skills.' },
  { icon: <FiAward />, title: 'CodeSoft Internship', desc: 'Completed a professional internship at CodeSoft, gaining industry experience in software development.' },
];

export default function Achievements() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section className="section" id="achievements" ref={ref}>
      <div className="section-header">
        <motion.p className="section-label" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}>Achievements</motion.p>
        <motion.h2 className="section-title" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}>
          Milestones & Recognition
        </motion.h2>
        <div className="section-line" />
      </div>

      <div className="achievements-grid">
        {achievements.map((a, i) => (
          <motion.div className="achievement-card glass-card" key={i} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 + i * 0.15 }}>
            <div className="achievement-icon">{a.icon}</div>
            <div>
              <h3>{a.title}</h3>
              <p>{a.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
