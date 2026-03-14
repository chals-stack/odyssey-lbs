/* ================================================ */
/* DOSSIER: frontend/components/OdysseyProgress.jsx */
/* ================================================ */

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const OdysseyProgress = ({ steps, currentStep }) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className="fixed top-0 left-0 w-full z-50">
      <motion.div
        className="odyssey-progress"
        style={{ scaleX }}
      />
      
      <div className="fixed top-4 right-4 bg-black/30 backdrop-blur-md rounded-full p-2 border border-turquoise/20">
        <div className="flex gap-2">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className={`w-3 h-3 rounded-full ${
                index <= currentStep ? 'bg-turquoise' : 'bg-gray-600'
              }`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.5 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default OdysseyProgress;