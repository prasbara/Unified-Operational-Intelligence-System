"use client";

import React from "react";
import { motion } from "framer-motion";

interface LogoProps {
  variant?: "static" | "animated";
  size?: number;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ 
  variant = "static", 
  size = 40, 
  className = "" 
}) => {
  const isAnimated = variant === "animated";

  // Neural network nodes
  const nodes = [
    { x: 10, y: 15 }, { x: 30, y: 5 }, { x: 50, y: 15 },
    { x: 10, y: 45 }, { x: 30, y: 35 }, { x: 50, y: 45 },
    { x: 30, y: 55 }
  ];

  const connections = [
    [0, 1], [1, 2], [0, 4], [1, 4], [2, 5], 
    [3, 4], [4, 5], [4, 6]
  ];

  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 60 60" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Connections */}
      {connections.map(([start, end], i) => (
        <motion.line
          key={`line-${i}`}
          x1={nodes[start].x}
          y1={nodes[start].y}
          x2={nodes[end].x}
          y2={nodes[end].y}
          stroke="url(#logo-gradient)"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={isAnimated ? { pathLength: 0, opacity: 0 } : { pathLength: 1, opacity: 0.3 }}
          animate={isAnimated ? { 
            pathLength: [0, 1, 1, 0], 
            opacity: [0, 0.4, 0.4, 0] 
          } : { opacity: 0.3 }}
          transition={isAnimated ? {
            duration: 3,
            repeat: Infinity,
            delay: i * 0.2,
            ease: "easeInOut"
          } : {}}
        />
      ))}

      {/* Nodes */}
      {nodes.map((node, i) => (
        <motion.circle
          key={`node-${i}`}
          cx={node.x}
          cy={node.y}
          r="2.5"
          fill={i === 4 ? "var(--accent)" : "currentColor"}
          initial={isAnimated ? { scale: 1, opacity: 0.4 } : { scale: 1, opacity: 0.8 }}
          animate={isAnimated ? { 
            scale: [1, 1.3, 1],
            opacity: [0.4, 1, 0.4],
            filter: i === 4 ? ["blur(0px)", "blur(2px)", "blur(0px)"] : []
          } : {}}
          transition={isAnimated ? {
            duration: 2,
            repeat: Infinity,
            delay: i * 0.15,
            ease: "easeInOut"
          } : {}}
          style={{ opacity: i === 4 ? 1 : 0.6 }}
        />
      ))}

      <defs>
        <linearGradient id="logo-gradient" x1="0" y1="0" x2="60" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--accent)" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0.3" />
        </linearGradient>
      </defs>
    </svg>
  );
};
