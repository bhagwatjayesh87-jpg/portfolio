import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCode, FiServer, FiSmartphone, FiDatabase } from 'react-icons/fi';

const categories = [
  { title: 'Frontend', icon: <FiCode />, skills: ['HTML', 'CSS'] },
  { title: 'Backend', icon: <FiServer />, skills: ['Python', 'Django', 'Flask'] },
  { title: 'Mobile', icon: <FiSmartphone />, skills: ['Flutter'] },
  { title: 'Database', icon: <FiDatabase />, skills: ['SQL'] },
];

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section className="section" id="skills" ref={ref}>
      <div className="section-header">
        <motion.p className="section-label" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}>My Skills</motion.p>
        <motion.h2 className="section-title" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}>
          Technologies I Work With
        </motion.h2>
        <div className="section-line" />
      </div>

      <div className="skills-grid">
        {categories.map((cat, i) => (
          <motion.div
            className="skill-category glass-card"
            key={cat.title}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15 * i, duration: 0.5 }}
          >
            <h3><span className="icon">{cat.icon}</span> {cat.title}</h3>
            <div className="skill-list">
              {cat.skills.map((skill) => (
                <span className="skill-tag" key={skill}>{skill}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
