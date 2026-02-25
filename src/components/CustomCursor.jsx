import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';
import useMediaQuery from '../hooks/useMediaQuery';

export default function CustomCursor() {
  const isTouchDevice = useMediaQuery('(hover: none) and (pointer: coarse)');
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const rafRef = useRef(null);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 400, mass: 0.5 };
  const ringSpringConfig = { damping: 22, stiffness: 200, mass: 0.8 };

  const dotX = useSpring(cursorX, springConfig);
  const dotY = useSpring(cursorY, springConfig);
  const ringX = useSpring(cursorX, ringSpringConfig);
  const ringY = useSpring(cursorY, ringSpringConfig);

  const moveCursor = useCallback(
    (e) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        cursorX.set(e.clientX);
        cursorY.set(e.clientY);
      });
    },
    [cursorX, cursorY]
  );

  const handleMouseEnter = useCallback(() => setIsVisible(true), []);
  const handleMouseLeave = useCallback(() => setIsVisible(false), []);
  const handleMouseDown = useCallback(() => setIsClicking(true), []);
  const handleMouseUp = useCallback(() => setIsClicking(false), []);

  useEffect(() => {
    if (isTouchDevice) return;

    const handleHoverStart = () => setIsHovering(true);
    const handleHoverEnd = () => setIsHovering(false);

    document.addEventListener('mousemove', moveCursor, { passive: true });
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);

    // Observe interactive elements for hover state
    const interactiveSelectors =
      'a, button, [role="button"], input, textarea, select, [data-cursor-hover]';

    const addHoverListeners = () => {
      const elements = document.querySelectorAll(interactiveSelectors);
      elements.forEach((el) => {
        el.addEventListener('mouseenter', handleHoverStart);
        el.addEventListener('mouseleave', handleHoverEnd);
      });
      return elements;
    };

    let elements = addHoverListeners();

    // Use MutationObserver to handle dynamically added elements
    const observer = new MutationObserver(() => {
      // Clean up old listeners
      elements.forEach((el) => {
        el.removeEventListener('mouseenter', handleHoverStart);
        el.removeEventListener('mouseleave', handleHoverEnd);
      });
      // Re-apply
      elements = addHoverListeners();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      elements.forEach((el) => {
        el.removeEventListener('mouseenter', handleHoverStart);
        el.removeEventListener('mouseleave', handleHoverEnd);
      });
      observer.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [
    isTouchDevice,
    moveCursor,
    handleMouseEnter,
    handleMouseLeave,
    handleMouseDown,
    handleMouseUp,
  ]);

  // Don't render on touch devices
  if (isTouchDevice) return null;

  const dotSize = isHovering ? 48 : isClicking ? 6 : 8;
  const ringSize = isHovering ? 60 : isClicking ? 28 : 36;

  return (
    <>
      {/* Dot */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[99999]"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
          mixBlendMode: 'difference',
        }}
        animate={{
          width: dotSize,
          height: dotSize,
          opacity: isVisible ? 1 : 0,
          backgroundColor: isHovering
            ? 'rgba(255, 255, 255, 0.12)'
            : 'rgba(255, 255, 255, 1)',
          borderRadius: '9999px',
        }}
        transition={{
          width: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
          height: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
          opacity: { duration: 0.2 },
          backgroundColor: { duration: 0.25 },
        }}
      />

      {/* Ring */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[99998] rounded-full"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          mixBlendMode: 'difference',
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: isVisible ? (isHovering ? 0.4 : 0.6) : 0,
          borderWidth: isHovering ? '2px' : '1.5px',
          borderColor: isHovering
            ? 'rgba(255, 255, 255, 0.4)'
            : 'rgba(255, 255, 255, 0.5)',
          scale: isClicking ? 0.85 : 1,
        }}
        transition={{
          width: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
          height: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
          opacity: { duration: 0.25 },
          borderColor: { duration: 0.25 },
          borderWidth: { duration: 0.25 },
          scale: { duration: 0.15 },
        }}
      />
    </>
  );
}
