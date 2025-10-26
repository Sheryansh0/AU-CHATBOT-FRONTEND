/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#004d9c",
        "primary-dark": "#003d7a",
        accent: "#ffc300",
        "accent-light": "#ffe066",
        "cyber-blue": "#00d4ff",
        "cyber-purple": "#9d4edd",
        "cyber-pink": "#ff006e",
        "neon-cyan": "#00f5ff",
      },
      animation: {
        // Original animations
        "slide-in": "slideIn 0.3s ease-out",
        "fade-in": "fadeIn 0.3s ease-out",
        "bounce-gentle": "bounceGentle 2s ease-in-out infinite",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        // New futuristic animations
        "glow-pulse": "glowPulse 2s ease-in-out infinite",
        "float-rotate": "floatRotate 8s linear infinite",
        shimmer: "shimmer 3s ease-in-out infinite",
        "neon-flicker": "neonFlicker 0.15s infinite",
        morph: "morph 8s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        "float-up": "floatUp 3s ease-in-out infinite",
        "hex-rotate": "hexRotate 20s linear infinite",
        "blur-in": "blurIn 0.6s ease-out",
        "slide-down": "slideDown 0.5s ease-out",
        "pop-in": "popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
      keyframes: {
        slideIn: {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        bounceGentle: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        pulseGlow: {
          "0%, 100%": { "box-shadow": "0 0 20px rgba(0, 77, 156, 0.3)" },
          "50%": { "box-shadow": "0 0 40px rgba(0, 77, 156, 0.5)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        // New futuristic keyframes
        glowPulse: {
          "0%, 100%": {
            "box-shadow":
              "0 0 5px rgba(0, 244, 255, 0.3), inset 0 0 5px rgba(0, 244, 255, 0.1)",
          },
          "50%": {
            "box-shadow":
              "0 0 20px rgba(0, 244, 255, 0.8), inset 0 0 20px rgba(0, 244, 255, 0.3)",
          },
        },
        floatRotate: {
          "0%": { transform: "translateY(0) rotateZ(0deg)" },
          "50%": { transform: "translateY(-20px) rotateZ(180deg)" },
          "100%": { transform: "translateY(0) rotateZ(360deg)" },
        },
        shimmer: {
          "0%, 100%": {
            background:
              "linear-gradient(90deg, transparent 0%, rgba(0, 244, 255, 0.1) 45%, rgba(0, 244, 255, 0.2) 50%, rgba(0, 244, 255, 0.1) 55%, transparent 100%)",
            backgroundSize: "200% 100%",
            backgroundPosition: "200% 0",
          },
          "50%": {
            background:
              "linear-gradient(90deg, transparent 0%, rgba(0, 244, 255, 0.1) 45%, rgba(0, 244, 255, 0.2) 50%, rgba(0, 244, 255, 0.1) 55%, transparent 100%)",
            backgroundSize: "200% 100%",
            backgroundPosition: "0 0",
          },
        },
        neonFlicker: {
          "0%, 100%": {
            opacity: "1",
            textShadow: "0 0 10px #00f5ff, 0 0 20px #0099ff",
          },
          "50%": {
            opacity: "0.8",
            textShadow: "0 0 5px #00f5ff, 0 0 10px #0099ff",
          },
        },
        morph: {
          "0%, 100%": { borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" },
          "25%": { borderRadius: "30% 60% 70% 40% / 50% 60% 30% 60%" },
          "50%": { borderRadius: "40% 60% 40% 40% / 40% 40% 60% 40%" },
          "75%": { borderRadius: "70% 40% 40% 60% / 40% 60% 40% 70%" },
        },
        floatUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "50%": { opacity: "1" },
          "100%": { transform: "translateY(-20px)", opacity: "0" },
        },
        hexRotate: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        blurIn: {
          "0%": { opacity: "0", filter: "blur(10px)" },
          "100%": { opacity: "1", filter: "blur(0)" },
        },
        slideDown: {
          "0%": { opacity: "0", transform: "translateY(-20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        popIn: {
          "0%": { opacity: "0", transform: "scale(0.8)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
      backdropFilter: {
        none: "none",
        blur: "blur(10px)",
        "blur-md": "blur(12px)",
        "blur-lg": "blur(16px)",
      },
      boxShadow: {
        "neon-blue":
          "0 0 10px rgba(0, 244, 255, 0.5), 0 0 20px rgba(0, 244, 255, 0.3)",
        "neon-purple":
          "0 0 10px rgba(157, 78, 221, 0.5), 0 0 20px rgba(157, 78, 221, 0.3)",
        "neon-pink":
          "0 0 10px rgba(255, 0, 110, 0.5), 0 0 20px rgba(255, 0, 110, 0.3)",
        "cyber-glow":
          "0 0 20px rgba(0, 244, 255, 0.6), inset 0 0 20px rgba(0, 244, 255, 0.1)",
      },
    },
  },
  darkMode: "class",
  plugins: [],
};
