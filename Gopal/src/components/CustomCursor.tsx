import { useEffect, useRef, useState } from 'react';

export const CustomCursor = () => {
  const lensRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  const mouse = useRef({ x: -200, y: -200 });
  const lensPos = useRef({ x: -200, y: -200 });
  const [visible, setVisible] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    let animFrame: number;

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);

    const onHoverStart = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, [role="button"], input, textarea, select, label')) {
        setHovering(true);
      }
    };
    const onHoverEnd = () => setHovering(false);

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('mouseup', onUp);
    document.addEventListener('mouseover', onHoverStart);
    document.addEventListener('mouseout', onHoverEnd);

    const animate = () => {
      // Lens follows with a smooth lag
      lensPos.current.x += (mouse.current.x - lensPos.current.x) * 0.1;
      lensPos.current.y += (mouse.current.y - lensPos.current.y) * 0.1;

      if (lensRef.current) {
        lensRef.current.style.transform = `translate(${lensPos.current.x}px, ${lensPos.current.y}px) translate(-50%, -50%)`;
      }
      // Dot snaps instantly to cursor
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouse.current.x}px, ${mouse.current.y}px) translate(-50%, -50%)`;
      }

      animFrame = requestAnimationFrame(animate);
    };

    animFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animFrame);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseover', onHoverStart);
      document.removeEventListener('mouseout', onHoverEnd);
    };
  }, [visible]);

  const size = clicking ? 44 : hovering ? 56 : 48;

  return (
    <>
      <style>{`* { cursor: none !important; }`}</style>

      {/* ── Lens (mix-blend-mode: difference → inverts underlying colors) ── */}
      <div
        ref={lensRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: `${size}px`,
          height: `${size}px`,
          pointerEvents: 'none',
          zIndex: 99998,
          willChange: 'transform',
          transition: 'width 0.2s ease, height 0.2s ease, opacity 0.25s ease',
          opacity: visible ? 1 : 0,
          mixBlendMode: 'difference',
        }}
      >
        {/* Solid white fill — required for difference blend to invert text */}
        <div style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          background: 'white',
        }} />
      </div>

      {/* ── Sharp center dot ── */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: clicking ? '5px' : '4px',
          height: clicking ? '5px' : '4px',
          borderRadius: '50%',
          background: 'white',
          pointerEvents: 'none',
          zIndex: 99999,
          willChange: 'transform',
          mixBlendMode: 'difference',
          transition: 'width 0.1s ease, height 0.1s ease, opacity 0.25s ease',
          opacity: visible ? 1 : 0,
        }}
      />
    </>
  );
};
