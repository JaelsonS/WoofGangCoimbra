import { useEffect, useRef, useState } from "react";

/** Lightweight scroll reveal — no Framer Motion (better TBT / mobile Lighthouse). */
export const Reveal = ({ children, delay = 0, className = "" }) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${shown ? "reveal-in" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
};

export const Stagger = ({ children, className = "", delay = 0 }) => (
  <div className={className} style={delay ? { "--stagger-delay": `${delay}s` } : undefined}>
    {children}
  </div>
);

export const StaggerItem = ({ children, className = "" }) => (
  <Reveal className={className}>{children}</Reveal>
);
