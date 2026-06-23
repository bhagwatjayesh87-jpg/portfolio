import { useMemo } from 'react';

const icons = ['⚛️', '🐍', '🎯', '💎', '🚀', '⚡', '🔥', '🌐', '📱', '🛠️'];

export default function FloatingIcons() {
  const items = useMemo(() =>
    icons.map((icon, i) => ({
      icon,
      left: `${Math.random() * 90 + 5}%`,
      duration: Math.random() * 20 + 15,
      delay: Math.random() * 15,
      size: Math.random() * 1 + 1.2,
    })), []);

  return (
    <div className="floating-icons" aria-hidden="true">
      {items.map((item, i) => (
        <div
          key={i}
          className="floating-icon"
          style={{
            left: item.left,
            fontSize: `${item.size}rem`,
            animationDuration: `${item.duration}s`,
            animationDelay: `${item.delay}s`,
          }}
        >
          {item.icon}
        </div>
      ))}
    </div>
  );
}
