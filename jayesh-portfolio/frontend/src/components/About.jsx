import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section className="section" id="about" ref={ref}>
      <div className="section-header">
        <motion.p className="section-label" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.1 }}>About Me</motion.p>
        <motion.h2 className="section-title" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}>
          Get To Know Me
        </motion.h2>
        <div className="section-line" />
      </div>

      <div className="about-grid">
        <motion.div className="about-text" initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3, duration: 0.6 }}>
          <p>
            I'm <strong>Jayesh Nitin Bhagwat</strong>, a passionate technology enthusiast currently pursuing my
            Bachelor's Degree at <strong>SVKM'S Institute of Technology, Dhule</strong> with a CGPA of 7.5.
          </p>
          <p>
            My journey in tech revolves around Full Stack Development, Python, Flutter, Backend Engineering,
            and building innovative digital solutions that make a real impact.
          </p>
          <p>
            I believe in writing clean, scalable code and creating products that blend functionality with
            beautiful user experiences. Every project is an opportunity to push boundaries and learn something new.
          </p>
          <div className="about-stats">
            {[
              { num: '6+', label: 'Projects Built' },
              { num: '4+', label: 'Technologies' },
              { num: '7.5', label: 'CGPA' },
              { num: '1+', label: 'Internships' },
            ].map((stat, i) => (
              <div className="stat-card glass-card" key={i}>
                <div className="stat-number">{stat.num}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div className="about-image-box glass-card" initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.4, duration: 0.6 }}>
          <div className="glow" />
          <span style={{ fontSize: '6rem', opacity: 0.15 }}>👨‍💻</span>
        </motion.div>
      </div>
    </section>
  );
}
