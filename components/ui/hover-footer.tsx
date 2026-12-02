"use client";
import React, { useRef, useEffect, useState, useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export const TextHoverEffect = ({
  text,
  duration,
  className,
}: {
  text: string;
  duration?: number;
  automatic?: boolean;
  className?: string;
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const uid = useId().replace(/:/g, "");
  const textGradientId = `np-text-gradient-${uid}`;
  const revealMaskId = `np-reveal-mask-${uid}`;
  const textMaskId = `np-text-mask-${uid}`;
  const prefersReducedMotion = useReducedMotion();

  const [cursor, setCursor] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [maskPosition, setMaskPosition] = useState({ cx: "50%", cy: "50%" });

  useEffect(() => {
    if (svgRef.current && cursor.x !== null && cursor.y !== null) {
      const svgRect = svgRef.current.getBoundingClientRect();
      if (svgRect.width > 0 && svgRect.height > 0) {
        const cxPercentage = ((cursor.x - svgRect.left) / svgRect.width) * 100;
        const cyPercentage = ((cursor.y - svgRect.top) / svgRect.height) * 100;
        setMaskPosition({
          cx: `${cxPercentage}%`,
          cy: `${cyPercentage}%`,
        });
      }
    }
  }, [cursor]);

  const svgTextStyle: React.CSSProperties = {
    fontKerning: "none",
    letterSpacing: "0.025em",
  };

  return (
    <svg
      ref={svgRef}
      width="100%"
      height="100%"
      viewBox="0 0 594 57"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
      className={cn("block h-auto w-full select-none uppercase cursor-pointer", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={textGradientId}
          gradientUnits="userSpaceOnUse"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          {hovered && (
            <>
              <stop offset="0%" stopColor="#eab308" />
              <stop offset="25%" stopColor="#ef4444" />
              <stop offset="50%" stopColor="#80eeb4" />
              <stop offset="75%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </>
          )}
        </linearGradient>

        <motion.radialGradient
          id={revealMaskId}
          gradientUnits="userSpaceOnUse"
          r="20%"
          initial={{ cx: "50%", cy: "50%" }}
          animate={maskPosition}
          transition={{
            duration: prefersReducedMotion ? 0 : (duration ?? 0),
            ease: "easeOut",
          }}
        >
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </motion.radialGradient>
        <mask id={textMaskId}>
          <rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            fill={`url(#${revealMaskId})`}
          />
        </mask>
      </defs>
      <text
        x="50%"
        y="61.5%"
        textAnchor="middle"
        dominantBaseline="middle"
        strokeWidth="0.58"
        className="fill-transparent stroke-[#006D64]/25 font-[helvetica] text-[72px] font-bold"
        style={{ ...svgTextStyle, opacity: hovered ? 0.7 : 0 }}
      >
        {text}
      </text>
      <motion.text
        x="50%"
        y="61.5%"
        textAnchor="middle"
        dominantBaseline="middle"
        strokeWidth="0.58"
        className="fill-transparent stroke-[#006D64]/35 font-[helvetica] text-[72px] font-bold"
        style={svgTextStyle}
        initial={
          prefersReducedMotion
            ? { strokeDashoffset: 0, strokeDasharray: 1000 }
            : { strokeDashoffset: 1000, strokeDasharray: 1000 }
        }
        animate={{
          strokeDashoffset: 0,
          strokeDasharray: 1000,
        }}
        transition={{
          duration: prefersReducedMotion ? 0 : 4,
          ease: "easeInOut",
        }}
      >
        {text}
      </motion.text>
      <text
        x="50%"
        y="61.5%"
        textAnchor="middle"
        dominantBaseline="middle"
        stroke={`url(#${textGradientId})`}
        strokeWidth="0.58"
        mask={`url(#${textMaskId})`}
        className="fill-transparent font-[helvetica] text-[72px] font-bold"
        style={svgTextStyle}
      >
        {text}
      </text>
    </svg>
  );
};

export const FooterBackgroundGradient = ({ className }: { className?: string }) => {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 z-0", className)}
      style={{
        background:
          "radial-gradient(120% 110% at 50% 0%, rgba(233, 250, 245, 0.96) 40%, rgba(206, 241, 231, 0.94) 76%, rgba(160, 227, 213, 0.55) 100%)",
      }}
    />
  );
};
