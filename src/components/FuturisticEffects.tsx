import React from "react";
import { motion } from "framer-motion";

/**
 * AnimatedBorder Component
 * Creates a glowing animated border effect
 */
export const AnimatedBorder: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = "" }) => {
  return (
    <motion.div
      className={`relative overflow-hidden ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Animated gradient border */}
      <motion.div
        className="absolute inset-0 rounded-xl"
        style={{
          background: "linear-gradient(45deg, #00f5ff, #0099ff, #00f5ff)",
          backgroundSize: "300% 300%",
          padding: "2px",
          pointerEvents: "none",
        }}
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};

/**
 * GlassMorphPanel Component
 * Creates a glassmorphism effect with backdrop blur
 */
export const GlassMorphPanel: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = "" }) => {
  return (
    <motion.div
      className={`
        bg-white/10 dark:bg-white/5
        backdrop-blur-md
        border border-white/20 dark:border-white/10
        rounded-2xl
        shadow-2xl
        ${className}
      `}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      whileHover={{
        backgroundColor: "rgba(255, 255, 255, 0.15)",
        transition: { duration: 0.3 },
      }}
    >
      {children}
    </motion.div>
  );
};

/**
 * NeonText Component
 * Creates a neon glowing text effect
 */
export const NeonText: React.FC<{
  children: React.ReactNode;
  color?: "cyan" | "purple" | "pink" | "blue";
  className?: string;
}> = ({ children, color = "cyan", className = "" }) => {
  const colorMap = {
    cyan: "text-cyan-400 drop-shadow-[0_0_8px_rgba(0,244,255,0.8)]",
    purple: "text-purple-400 drop-shadow-[0_0_8px_rgba(157,78,221,0.8)]",
    pink: "text-pink-400 drop-shadow-[0_0_8px_rgba(255,0,110,0.8)]",
    blue: "text-blue-400 drop-shadow-[0_0_8px_rgba(0,153,255,0.8)]",
  };

  return (
    <motion.span
      className={`${colorMap[color]} font-bold ${className}`}
      animate={{
        textShadow: [
          `0 0 10px rgba(0, 244, 255, 0.5)`,
          `0 0 20px rgba(0, 244, 255, 0.8)`,
          `0 0 10px rgba(0, 244, 255, 0.5)`,
        ],
      }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      {children}
    </motion.span>
  );
};

/**
 * FloatingParticles Component
 * Renders floating animated particles
 */
export const FloatingParticles: React.FC<{ count?: number }> = ({
  count = 20,
}) => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-cyan-400 rounded-full"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            opacity: 0,
          }}
          animate={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 10 + Math.random() * 20,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            boxShadow: "0 0 10px rgba(0, 244, 255, 0.8)",
          }}
        />
      ))}
    </div>
  );
};

/**
 * OrbitingCircles Component
 * Creates orbiting circle elements
 */
export const OrbitingCircles: React.FC<{
  children?: React.ReactNode;
  className?: string;
}> = ({ children, className = "" }) => {
  return (
    <motion.div
      className={`relative w-full h-full ${className}`}
      animate={{ rotate: 360 }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      {/* Outer ring */}
      <motion.div
        className="absolute inset-0 rounded-full border border-cyan-400/30"
        style={{ boxShadow: "inset 0 0 20px rgba(0, 244, 255, 0.2)" }}
      />

      {/* Middle ring */}
      <motion.div
        className="absolute inset-6 rounded-full border border-purple-400/30"
        style={{ boxShadow: "inset 0 0 15px rgba(157, 78, 221, 0.2)" }}
      />

      {/* Inner content */}
      <div className="absolute inset-12 flex items-center justify-center rounded-full border border-cyan-400/20">
        {children}
      </div>
    </motion.div>
  );
};

/**
 * HolographicText Component
 * Creates a holographic text effect with 3D appearance
 */
export const HolographicText: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = "" }) => {
  return (
    <motion.div
      className={`relative ${className}`}
      whileHover={{ scale: 1.05 }}
    >
      <motion.div
        className="text-transparent bg-clip-text"
        style={{
          backgroundImage:
            "linear-gradient(45deg, #00f5ff, #0099ff, #ff006e, #00f5ff)",
          backgroundSize: "300% 300%",
        }}
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {children}
      </motion.div>

      {/* Blur layer for depth */}
      <motion.div
        className="absolute inset-0 text-transparent bg-clip-text blur-sm opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(45deg, #00f5ff, #0099ff, #ff006e, #00f5ff)",
          backgroundSize: "300% 300%",
        }}
        animate={{
          backgroundPosition: ["100% 100%", "0% 0%", "100% 100%"],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

/**
 * CyberButton Component
 * Enhanced button with cyber aesthetic
 */
export const CyberButton: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}> = ({ children, onClick, className = "", disabled = false }) => {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={`
        relative px-6 py-3 font-bold text-white rounded-lg
        bg-gradient-to-r from-cyan-500 to-blue-500
        border border-cyan-400/50
        overflow-hidden
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Animated background shine */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20"
        animate={{ x: ["-100%", "100%"] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ pointerEvents: "none" }}
      />

      {/* Neon glow effect */}
      <motion.div
        className="absolute inset-0 rounded-lg"
        animate={{
          boxShadow: [
            "0 0 20px rgba(0, 244, 255, 0.5)",
            "0 0 40px rgba(0, 244, 255, 0.8)",
            "0 0 20px rgba(0, 244, 255, 0.5)",
          ],
        }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ pointerEvents: "none" }}
      />

      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

export default {
  AnimatedBorder,
  GlassMorphPanel,
  NeonText,
  FloatingParticles,
  OrbitingCircles,
  HolographicText,
  CyberButton,
};
