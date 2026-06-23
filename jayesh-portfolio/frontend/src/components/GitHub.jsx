import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiStar, FiGitBranch, FiExternalLink } from 'react-icons/fi';
import { fetchGitHubStats } from '../utils/api';

const LANG_COLORS = {
  Python: '#3572A5', JavaScript: '#f1e05a', HTML: '#e34c26', CSS: '#563d7c',
  Dart: '#00B4AB', TypeScript: '#2b7489', Java: '#b07219', C: '#555555',
};

export default function GitHub() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGitHubStats()
      .then(setData)
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  const stats = data ? [
    { label: 'Repositories', value: data.user.public_repos },
    { label: 'Total Stars', value: data.total_stars },
    { label: 'Total Forks', value: data.total_forks },
    { label: 'Followers', value: data.user.followers },
  ] : [];

  const totalLangs = data ? Object.values(data.languages).reduce((a, b) => a + b, 0) : 0;

  return (
    <section className="section" id="github" ref={ref}>
      <div className="section-header">
        <motion.p className="section-label" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}>GitHub</motion.p>
        <motion.h2 className="section-title" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}>
          Open Source & Activity
        </motion.h2>
        <div className="section-line" />
      </div>

      {loading && <div className="loading-spinner" />}

      {!loading && data && (
        <>
          <div className="github-grid">
            {stats.map((s, i) => (
              <motion.div className="github-stat-card glass-card" key={i} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.15 * i }}>
                <div className="number">{s.value}</div>
                <div className="label">{s.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Language Bar */}
          {totalLangs > 0 && (
            <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.5 }}>
              <div className="lang-bar">
                {Object.entries(data.languages).map(([lang, count]) => (
                  <div key={lang} style={{ width: `${(count / totalLangs) * 100}%`, background: LANG_COLORS[lang] || '#888' }} />
                ))}
              </div>
              <div className="lang-legend">
                {Object.entries(data.languages).map(([lang, count]) => (
                  <span key={lang}>
                    <span className="lang-dot" style={{ background: LANG_COLORS[lang] || '#888' }} />
                    {lang} ({Math.round((count / totalLangs) * 100)}%)
                  </span>
                ))}
              </div>
            </motion.div>
          )}

          {/* Contribution Graph */}
          <motion.div className="github-graph" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.6 }}>
            <img src={`https://ghchart.rshah.org/00b4ff/bhagwatjayesh87-jpg`} alt="GitHub Contribution Graph" loading="lazy" />
          </motion.div>

          {/* Top Repos */}
          <div className="github-repos">
            {data.top_repos.map((repo, i) => (
              <motion.div className="github-repo-card glass-card" key={i} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 + i * 0.1 }}>
                <h4>
                  <a href={repo.html_url} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {repo.name} <FiExternalLink size={14} />
                  </a>
                </h4>
                <p>{repo.description || 'No description available.'}</p>
                <div className="repo-meta">
                  {repo.language && <span><span className="lang-dot" style={{ background: LANG_COLORS[repo.language] || '#888', width: 8, height: 8 }} /> {repo.language}</span>}
                  <span><FiStar size={13} /> {repo.stargazers_count}</span>
                  <span><FiGitBranch size={13} /> {repo.forks_count}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </>
      )}

      {!loading && !data && (
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
          Unable to load GitHub data. Visit{' '}
          <a href="https://github.com/bhagwatjayesh87-jpg" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>my profile</a> directly.
        </p>
      )}
    </section>
  );
}
