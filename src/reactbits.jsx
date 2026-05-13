/**
 * reactbits-style animation primitives
 * Inspired by https://reactbits.dev (SplitText, ShinyText, StarBorder, ClickSpark, GradientText)
 */
import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";

/* -------- SplitText: per-character reveal with blur+rise -------- */
export function SplitText({
  text,
  delay = 0,
  stagger = 0.04,
  duration = 0.7,
  className = "",
  as: Tag = "h1",
  blur = true,
}) {
  const chars = text.split("");
  const MotionTag = motion[Tag] || motion.h1;
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 24,
      filter: blur ? "blur(8px)" : "blur(0px)",
    },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <MotionTag
      className={className}
      initial="hidden"
      animate="show"
      transition={{ delayChildren: delay, staggerChildren: stagger }}
      aria-label={text}
    >
      {chars.map((ch, i) => (
        <motion.span
          key={i}
          variants={itemVariants}
          style={{ display: "inline-block", whiteSpace: "pre" }}
        >
          {ch}
        </motion.span>
      ))}
    </MotionTag>
  );
}

/* -------- ShinyText: moving shine sweep across text -------- */
export function ShinyText({ text, className = "", speed = 4 }) {
  return (
    <span
      className={`rb-shiny ${className}`}
      style={{ animationDuration: `${speed}s` }}
    >
      {text}
    </span>
  );
}

/* -------- GradientText: animated rotating gradient -------- */
export function GradientText({ children, className = "", speed = 6 }) {
  return (
    <span
      className={`rb-gradient ${className}`}
      style={{ animationDuration: `${speed}s` }}
    >
      {children}
    </span>
  );
}

/* -------- StarBorder: rotating conic-gradient border -------- */
export function StarBorder({ as: Tag = "a", children, className = "", speed = 5, ...rest }) {
  return (
    <Tag className={`rb-starborder ${className}`} {...rest}>
      <span className="rb-starborder__beam" style={{ animationDuration: `${speed}s` }} />
      <span className="rb-starborder__inner">{children}</span>
    </Tag>
  );
}

/* -------- ClickSpark: particle burst on every click -------- */
export function ClickSpark({
  children,
  sparkColor = "#8B5CF6",
  sparkSize = 10,
  sparkRadius = 18,
  count = 10,
  duration = 480,
}) {
  const ref = useRef(null);
  const [sparks, setSparks] = useState([]);
  const nextId = useRef(0);

  const handleClick = useCallback(
    (e) => {
      const rect = ref.current?.getBoundingClientRect();
      if (!rect) return;
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const id = nextId.current++;
      const burst = Array.from({ length: count }, (_, i) => ({
        id: `${id}-${i}`,
        angle: (i / count) * Math.PI * 2,
        x,
        y,
      }));
      setSparks((s) => [...s, ...burst]);
      setTimeout(() => {
        setSparks((s) => s.filter((sp) => !burst.find((b) => b.id === sp.id)));
      }, duration + 50);
    },
    [count, duration]
  );

  return (
    <div
      ref={ref}
      onClick={handleClick}
      style={{ position: "relative", width: "100%", height: "100%" }}
    >
      {children}
      <svg
        className="rb-clickspark"
        style={{ width: "100%", height: "100%" }}
        aria-hidden="true"
      >
        {sparks.map((s) => {
          const dx = Math.cos(s.angle) * sparkRadius * 2;
          const dy = Math.sin(s.angle) * sparkRadius * 2;
          return (
            <line
              key={s.id}
              x1={s.x}
              y1={s.y}
              x2={s.x}
              y2={s.y}
              stroke={sparkColor}
              strokeWidth={2}
              strokeLinecap="round"
            >
              <animate
                attributeName="x2"
                from={s.x}
                to={s.x + dx}
                dur={`${duration}ms`}
                fill="freeze"
              />
              <animate
                attributeName="y2"
                from={s.y}
                to={s.y + dy}
                dur={`${duration}ms`}
                fill="freeze"
              />
              <animate
                attributeName="opacity"
                from="1"
                to="0"
                dur={`${duration}ms`}
                fill="freeze"
              />
              <animate
                attributeName="stroke-width"
                from="2"
                to="0"
                dur={`${duration}ms`}
                fill="freeze"
              />
            </line>
          );
        })}
      </svg>
    </div>
  );
}

/* -------- DotGrid: subtle animated dot grid background -------- */
export function DotGrid({ size = 24, dotSize = 1.5, color = "rgba(139, 92, 246, 0.25)" }) {
  return (
    <div
      className="rb-dotgrid"
      style={{
        "--rb-dot-size": `${dotSize}px`,
        "--rb-dot-color": color,
        "--rb-dot-gap": `${size}px`,
      }}
      aria-hidden="true"
    />
  );
}

/* -------- BlurReveal: simple in-view blur fade-up -------- */
export function BlurReveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

/* -------- useMagnetic: magnet effect for inline elements -------- */
export function Magnet({ children, strength = 0.25, className = "" }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const mx = e.clientX - (r.left + r.width / 2);
    const my = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${mx * strength}px, ${my * strength}px)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };
  return (
    <span
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className={`rb-magnet ${className}`}
      style={{ display: "inline-block", willChange: "transform" }}
    >
      {children}
    </span>
  );
}
