import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiGithub, FiExternalLink, FiCpu, FiShoppingCart, FiDollarSign, FiUsers, FiGlobe, FiCheckSquare } from 'react-icons/fi';

const projects = [
  {
    title: 'AI Resume Analyzer',
    desc: 'Intelligent resume parsing and analysis tool powered by AI to help job seekers optimize their resumes for better opportunities.',
    tags: ['Python', 'AI/ML', 'Flask'],
    icon: <FiCpu />,
    github: 'https://github.com/bhagwatjayesh87-jpg',
  },
  {
    title: 'Django E-Commerce Platform',
    desc: 'Full-featured e-commerce platform with product management, shopping cart, payment integration, and admin dashboard.',
    tags: ['Python', 'Django', 'SQL', 'HTML/CSS'],
    icon: <FiShoppingCart />,
    github: 'https://github.com/bhagwatjayesh87-jpg',
  },
  {
    title: 'Flutter Expense Tracker',
    desc: 'Cross-platform mobile application for tracking daily expenses with charts, categories, and budget management features.',
    tags: ['Flutter', 'Dart', 'SQLite'],
    icon: <FiDollarSign />,
    github: 'https://github.com/bhagwatjayesh87-jpg',
  },
  {
    title: 'Student Management System',
    desc: 'Comprehensive student management solution for educational institutions with enrollment, grades, and attendance tracking.',
    tags: ['Python', 'Django', 'SQL'],
    icon: <FiUsers />,
    github: 'https://github.com/bhagwatjayesh87-jpg',
  },
  {
    title: 'Portfolio Website',
    desc: 'Modern, animated personal portfolio website showcasing projects, skills, and professional journey with premium UI/UX.',
    tags: ['React', 'FastAPI', 'CSS'],
    icon: <FiGlobe />,
    github: 'https://github.com/bhagwatjayesh87-jpg',
  },
  {
    title: 'Task Management App',
    desc: 'Productivity application for managing tasks with priority levels, deadlines, progress tracking, and team collaboration features.',
    tags: ['Python', 'Flask', 'SQL'],
    icon: <FiCheckSquare />,
    github: 'https://github.com/bhagwatjayesh87-jpg',
  },
];

export default function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="section" id="projects" ref={ref}>
      <div className="section-header">
        <motion.p className="section-label" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}>Projects</motion.p>
        <motion.h2 className="section-title" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}>
          Featured Work
        </motion.h2>
        <div className="section-line" />
      </div>

      <div className="projects-grid">
        {projects.map((p, i) => (
          <motion.div
            className="project-card glass-card"
            key={i}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
          >
            <div className="project-image">
              <span className="project-icon">{p.icon}</span>
              <div className="project-overlay">
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" style={{ padding: '10px 18px', fontSize: '0.85rem' }}>
                  <FiGithub /> Code
                </a>
                <a href="#" className="btn btn-primary" style={{ padding: '10px 18px', fontSize: '0.85rem' }}>
                  <FiExternalLink /> Demo
                </a>
              </div>
            </div>
            <div className="project-body">
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="project-tags">
                {p.tags.map((t) => <span key={t}>{t}</span>)}
              </div>
              <div className="project-actions">
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" style={{ padding: '8px 16px', fontSize: '0.8rem', flex: 1, justifyContent: 'center' }}>
                  <FiGithub /> GitHub
                </a>
                <a href="#" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.8rem', flex: 1, justifyContent: 'center' }}>
                  <FiExternalLink /> Live
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
