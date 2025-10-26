import React, { useState } from "react";
import { X, Save, RotateCcw } from "lucide-react";
import { useChatStore } from "../store/chatStore";
import { motion } from "framer-motion";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const { language, setLanguage } = useChatStore();
  const [tempLanguage, setTempLanguage] = useState(language);

  const handleSave = () => {
    setLanguage(tempLanguage);
    onClose();
  };

  const handleReset = () => {
    setTempLanguage("English");
    setLanguage("English");
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-gray-900 rounded-lg shadow-xl max-w-md w-full mx-4 p-6 border border-gray-200 dark:border-gray-800"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Settings
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X size={24} className="text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        {/* Settings Content */}
        <div className="space-y-6">
          {/* Language Setting */}
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
              Default Language
            </label>
            <select
              value={tempLanguage}
              onChange={(e) => setTempLanguage(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary font-medium"
            >
              <option value="English">English</option>
              <option value="Telugu">Telugu</option>
              <option value="Hindi">Hindi</option>
            </select>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Choose the default language for chat responses
            </p>
          </div>

          {/* Divider */}
          <hr className="border-gray-200 dark:border-gray-800" />

          {/* Info Section */}
          <div className="bg-blue-50 dark:bg-blue-900/30 rounded-lg p-4 space-y-2">
            <h3 className="font-semibold text-blue-900 dark:text-blue-100">
              About AnuragBot
            </h3>
            <p className="text-sm text-blue-800 dark:text-blue-200">
              Your AI Assistant for Anurag University. Get information about
              admissions, programs, campus facilities, and student life.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleReset}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
            >
              <RotateCcw size={18} />
              Reset
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSave}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-primary to-primary-dark text-white rounded-lg font-semibold hover:shadow-lg transition-all"
            >
              <Save size={18} />
              Save
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default SettingsModal;
