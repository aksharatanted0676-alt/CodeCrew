import React from 'react';
import { motion } from 'framer-motion';

export default function ConnectionPath({ start, end, isUnlocked, isCompleted }) {
  // Coordinates are in percentage, convert to relative values for SVG
  const x1 = start.x;
  const y1 = start.y;
  const x2 = end.x;
  const y2 = end.y;

  return (
    <svg className="map-svg" width="100%" height="100%" style={{ pointerEvents: 'none' }}>
      <motion.line
        x1={`${x1}%`}
        y1={`${y1}%`}
        x2={`${x2}%`}
        y2={`${y2}%`}
        className={`connection-line ${isUnlocked ? 'unlocked' : ''} ${isCompleted ? 'completed' : ''}`}
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeInOut" }}
      />
    </svg>
  );
}
