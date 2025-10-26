import { useEffect, useState } from "react";
import { useChatStore } from "./store/chatStore";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import AnimatedBackground from "./components/AnimatedBackground";
import { FloatingParticles } from "./components/FuturisticEffects";
import SettingsModal from "./components/SettingsModal";
import "./index.css";

function App() {
  const { isDarkMode } = useChatStore();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-white dark:bg-slate-950">
      {/* Animated background */}
      <AnimatedBackground />

      {/* Floating particles effect */}
      <FloatingParticles count={30} />

      {/* Main content */}
      <div className="relative z-10 flex h-full bg-gradient-to-br from-white/30 via-transparent to-white/20 dark:from-black/20 dark:via-transparent dark:to-black/20">
        <Sidebar onSettingsOpen={() => setIsSettingsOpen(true)} />
        <ChatWindow />
      </div>

      {/* Settings Modal - Rendered at top level for proper z-index */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  );
}

export default App;
