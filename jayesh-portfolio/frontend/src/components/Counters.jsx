import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

function AnimatedCounter({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const counters = [
  { value: 6, suffix: '+', label: 'Projects Completed' },
  { value: 4, suffix: '+', label: 'Technologies Mastered' },
  { value: 1, suffix: '+', label: 'Internships' },
  { value: 500, suffix: '+', label: 'Lines of Code' },
];

export default function Counters() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div className="counter-section" ref={ref}>
      <div className="counter-grid">
        {counters.map((c, i) => (
          <motion.div className="counter-item glass-card" key={i} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.15 * i }}>
            <div className="counter-value">
              <AnimatedCounter target={c.value} suffix={c.suffix} />
            </div>
            <div className="counter-label">{c.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
