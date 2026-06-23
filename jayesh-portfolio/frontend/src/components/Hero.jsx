import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiArrowRight, FiDownload, FiMail } from 'react-icons/fi';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <span className="dot" />
          Available for opportunities
        </motion.div>

        <div className="hero-avatar">
          <div className="avatar-ring" />
          <div className="avatar-ring" />
          <div className="avatar-inner">JB</div>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Hi, I'm <span className="gradient-text">Jayesh</span>
        </motion.h1>

        <div className="hero-roles">
          <TypeAnimation
            sequence={[
              'Full Stack Developer', 1500,
              'Python Developer', 1500,
              'Django Developer', 1500,
              'Flutter Enthusiast', 1500,
              'Tech Explorer', 1500,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </div>

        <motion.p
          className="hero-tagline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Transforming ideas into scalable digital experiences through modern technology.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <a href="#projects" className="btn btn-primary">
            View Projects <FiArrowRight />
          </a>
          <a href="#contact" className="btn btn-outline">
            <FiMail /> Contact Me
          </a>
          <a href="#" className="btn btn-ghost">
            <FiDownload /> Resume
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
