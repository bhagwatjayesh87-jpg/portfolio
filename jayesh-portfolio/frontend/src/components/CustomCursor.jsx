import { useState, useEffect } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <>
      <div className="custom-cursor" style={{ left: pos.x - 10, top: pos.y - 10 }} aria-hidden="true" />
      <div className="cursor-dot" style={{ left: pos.x - 2.5, top: pos.y - 2.5 }} aria-hidden="true" />
    </>
  );
}
