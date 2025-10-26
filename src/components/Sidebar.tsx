import { useEffect } from "react";
import { Plus, Trash2, Moon, Sun, Settings } from "lucide-react";
import { useChatStore } from "../store/chatStore";
import axios from "axios";
import { motion } from "framer-motion";
import { GlassMorphPanel } from "./FuturisticEffects";
import { API_BASE_URL } from "../config/api";

interface SidebarProps {
  onSettingsOpen?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onSettingsOpen }) => {
  const {
    conversations,
    currentConversationId,
    isDarkMode,
    toggleDarkMode,
    setConversations,
    addConversation,
    setCurrentConversation,
    deleteConversation,
  } = useChatStore();

  useEffect(() => {
    loadConversations();
  }, []);

  const loadConversations = async () => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/api/conversations`
      );
      setConversations(response.data);
      if (response.data.length > 0) {
        setCurrentConversation(response.data[0].id);
      }
    } catch (error) {
      console.error("Error loading conversations:", error);
    }
  };

  const handleNewChat = async () => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/conversations`,
        {
          title: `Chat ${new Date().toLocaleString()}`,
        }
      );
      // Response now contains the full conversation object with messages
      addConversation(response.data);
      setCurrentConversation(response.data.id);
    } catch (error) {
      console.error("Error creating conversation:", error);
      alert("Error creating new conversation");
    }
  };

  const handleDeleteConversation = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Delete this conversation?")) {
      try {
        await axios.delete(`${API_BASE_URL}/api/conversations/${id}`);
        deleteConversation(id);
        // Load conversations again
        loadConversations();
      } catch (error) {
        console.error("Error deleting conversation:", error);
        alert("Error deleting conversation");
      }
    }
  };

  return (
    <motion.aside
      initial={{ x: -260 }}
      animate={{ x: 0 }}
      className="w-64 bg-gradient-to-b from-gray-900/50 to-gray-950/50 border-r border-cyan-400/20 flex flex-col shadow-lg backdrop-blur-sm hover:border-cyan-400/40 transition-colors duration-300"
    >
      {/* Header */}
      <GlassMorphPanel className="p-4 border-b border-cyan-400/20">
        <motion.button
          whileHover={{
            scale: 1.02,
            boxShadow: "0 0 20px rgba(0, 244, 255, 0.5)",
          }}
          whileTap={{ scale: 0.98 }}
          onClick={handleNewChat}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition-all border border-cyan-400/50 hover:border-cyan-300"
        >
          <Plus size={20} />
          <span>New Chat</span>
        </motion.button>
      </GlassMorphPanel>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {conversations.length === 0 ? (
          <div className="text-center text-gray-500 dark:text-gray-400 py-8">
            <p className="text-sm">No conversations yet</p>
            <p className="text-xs mt-2">Create one to get started!</p>
          </div>
        ) : (
          conversations.map((conv) => (
            <motion.button
              key={conv.id}
              onClick={() => setCurrentConversation(conv.id)}
              whileHover={{ x: 4 }}
              className={`w-full p-3 rounded-lg text-left transition-all group text-sm border ${
                currentConversationId === conv.id
                  ? "bg-gradient-to-r from-cyan-500/30 to-blue-500/30 text-white shadow-md border-cyan-400/60 hover:border-cyan-300"
                  : "bg-gray-800/30 text-gray-100 hover:bg-gray-700/40 border-gray-700/50 hover:border-cyan-400/40"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="truncate flex-1">{conv.title}</span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  onClick={(e) => handleDeleteConversation(conv.id, e)}
                  className={`opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-red-500/60 hover:text-white flex-shrink-0 ${
                    currentConversationId === conv.id
                      ? "text-white"
                      : "text-gray-400"
                  }`}
                >
                  <Trash2 size={14} />
                </motion.button>
              </div>
            </motion.button>
          ))
        )}
      </div>

      {/* Footer */}
      <GlassMorphPanel className="p-4 border-t border-cyan-400/20 flex gap-2">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleDarkMode}
          className="flex-1 p-2.5 rounded-lg bg-gradient-to-r from-purple-500/40 to-pink-500/40 hover:from-purple-500/60 hover:to-pink-500/60 text-white transition-all border border-purple-400/50 hover:border-purple-300/80"
          title="Toggle Theme"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSettingsOpen?.()}
          className="flex-1 p-2.5 rounded-lg bg-gradient-to-r from-cyan-500/40 to-blue-500/40 hover:from-cyan-500/60 hover:to-blue-500/60 text-white transition-all border border-cyan-400/50 hover:border-cyan-300/80"
          title="Settings"
        >
          <Settings size={20} />
        </motion.button>
      </GlassMorphPanel>
    </motion.aside>
  );
};

export default Sidebar;
