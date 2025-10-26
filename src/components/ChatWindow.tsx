import { useEffect, useRef, useState } from "react";
import {
  Send,
  Download,
  Trash2,
  Mic,
  MicOff,
  Loader,
  Upload,
  X,
} from "lucide-react";
import { useChatStore } from "../store/chatStore";
import MessageBubble from "./MessageBubble";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  GlassMorphPanel,
  NeonText,
  FloatingParticles,
} from "./FuturisticEffects";
import AnimatedBackground from "./AnimatedBackground";
import { API_BASE_URL } from "../config/api";

const ChatWindow: React.FC = () => {
  const {
    currentConversationId,
    getCurrentConversation,
    setLoading,
    isLoading,
    language,
    setConversations,
  } = useChatStore();

  const [inputValue, setInputValue] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [messages, setMessages] = useState<any[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const lastProcessedResultIndexRef = useRef<number>(-1);

  const conversation = getCurrentConversation();

  // Update messages when conversation changes
  useEffect(() => {
    if (conversation && conversation.messages) {
      setMessages(conversation.messages);
    } else {
      setMessages([]);
    }
  }, [conversation]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const autoResizeTextarea = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        Math.min(textareaRef.current.scrollHeight, 120) + "px";
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const validTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "application/pdf",
    ];
    if (!validTypes.includes(file.type)) {
      alert("Please upload a valid image (JPG, PNG, WebP) or PDF file.");
      return;
    }

    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      alert("File size must be less than 10MB.");
      return;
    }

    setSelectedFile(file);

    // Generate preview for images
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setFilePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setFilePreview(null);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setFilePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((!inputValue.trim() && !selectedFile) || !currentConversationId) return;

    const userMessage =
      inputValue.trim() || (selectedFile ? `[File: ${selectedFile.name}]` : "");
    setInputValue("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    // Store file reference before clearing it
    const fileToSend = selectedFile;

    // Add user message to local state
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        role: "user",
        content: userMessage,
        timestamp: new Date().toISOString(),
        file: fileToSend
          ? { name: fileToSend.name, type: fileToSend.type }
          : undefined,
      },
    ]);

    // Clear file immediately from UI
    handleRemoveFile();

    setLoading(true);

    try {
      // Prepare FormData if file is present
      const formData = new FormData();
      formData.append("message", userMessage);
      formData.append("conversation_id", currentConversationId);
      formData.append("language", language);

      if (fileToSend) {
        formData.append("file", fileToSend);
      }

      const response = await axios.post(
        `${API_BASE_URL}/api/chat`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.data.success) {
        // Fetch updated conversation
        const convResponse = await axios.get(
          `${API_BASE_URL}/api/conversations/${currentConversationId}`
        );
        setMessages(convResponse.data.messages);
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: "assistant",
          content:
            "Sorry, there was an error processing your message. Please try again.",
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleVoiceInput = () => {
    const SpeechRecognition =
      (window as any).webkitSpeechRecognition ||
      (window as any).SpeechRecognition;

    if (!SpeechRecognition) {
      alert(
        "Speech Recognition not supported in your browser. Please use Chrome, Edge, or Safari."
      );
      return;
    }

    const recognition = new SpeechRecognition();

    // Set language based on selected language
    const languageMap: { [key: string]: string } = {
      English: "en-US",
      Telugu: "te-IN",
      Hindi: "hi-IN",
    };

    recognition.lang = languageMap[language] || "en-US";
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onstart = () => {
      setIsRecording(true);
    };

    recognition.onresult = (event: any) => {
      let finalTranscript = "";

      // Only process results we haven't seen yet
      for (
        let i = Math.max(
          event.resultIndex,
          lastProcessedResultIndexRef.current + 1
        );
        i < event.results.length;
        i++
      ) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript + " ";
          lastProcessedResultIndexRef.current = i;
        }
      }

      // Only update input field with final results to avoid duplication
      if (finalTranscript.trim()) {
        setInputValue((prev) => {
          const newText = prev + (prev ? " " : "") + finalTranscript.trim();
          return newText;
        });
      }

      autoResizeTextarea();
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error);
      alert(`Error: ${event.error}`);
    };

    recognition.onend = () => {
      setIsRecording(false);
      // Reset the tracking ref for the next voice input
      lastProcessedResultIndexRef.current = -1;
    };

    recognition.start();
  };

  const handleExport = async () => {
    if (!currentConversationId) return;
    try {
      const response = await axios.post(`${API_BASE_URL}/api/export`, {
        conversation_id: currentConversationId,
        format: "markdown",
      });

      const element = document.createElement("a");
      element.setAttribute(
        "href",
        "data:text/markdown;charset=utf-8," +
          encodeURIComponent(response.data.content)
      );
      element.setAttribute("download", response.data.filename);
      element.style.display = "none";
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    } catch (error) {
      console.error("Error exporting:", error);
      alert("Error exporting conversation");
    }
  };

  const handleDelete = async () => {
    if (!currentConversationId || !confirm("Delete this conversation?")) return;
    try {
      await axios.delete(
        `${API_BASE_URL}/api/conversations/${currentConversationId}`
      );
      // Reload conversations
      const response = await axios.get(
        `${API_BASE_URL}/api/conversations`
      );
      setConversations(response.data);
      setMessages([]);
    } catch (error) {
      console.error("Error deleting:", error);
      alert("Error deleting conversation");
    }
  };

  if (!conversation) {
    return (
      <GlassMorphPanel className="flex-1 flex items-center justify-center">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-center"
        >
          <div className="text-6xl mb-4 animate-bounce">🤖</div>
          <h2 className="text-2xl font-bold mb-2">
            <NeonText color="cyan">Welcome to AnuragBot</NeonText>
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Create a new chat to get started
          </p>
        </motion.div>
      </GlassMorphPanel>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-gradient-to-br from-gray-950 via-gray-900 to-black relative">
      {/* Animated background */}
      <AnimatedBackground />

      {/* Floating particles overlay */}
      <FloatingParticles count={20} />

      {/* Main content with z-index */}
      <div className="relative z-20 flex flex-col h-full">
        {/* Header */}
        <GlassMorphPanel className="px-6 py-4 border-b border-gray-200/20 dark:border-gray-800/20 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">
              <NeonText color="cyan">{conversation.title || "Chat"}</NeonText>
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Your AI Assistant for Anurag University
            </p>
          </div>
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleExport}
              className="p-2.5 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-accent hover:text-white transition-colors"
              title="Export"
            >
              <Download size={20} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDelete}
              className="p-2.5 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-red-500 hover:text-white transition-colors"
              title="Delete"
            >
              <Trash2 size={20} />
            </motion.button>
          </div>
        </GlassMorphPanel>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <AnimatePresence mode="wait">
            {messages.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="h-full flex items-center justify-center text-center"
              >
                <div>
                  <div className="text-6xl mb-4 animate-bounce">🎓</div>
                  <h3 className="text-xl font-semibold mb-2">
                    Start a conversation
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 max-w-xs mx-auto">
                    Ask me anything about Anurag University - admissions,
                    programs, campus life, and more!
                  </p>
                </div>
              </motion.div>
            ) : (
              <>
                {messages.map((message, index) => (
                  <motion.div
                    key={message.id || index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <MessageBubble message={message} />
                  </motion.div>
                ))}
                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start"
                  >
                    <div className="bg-gray-200 dark:bg-gray-800 rounded-2xl px-4 py-3">
                      <div className="flex gap-2">
                        <div className="w-2 h-2 bg-gray-600 dark:bg-gray-400 rounded-full animate-bounce"></div>
                        <div
                          className="w-2 h-2 bg-gray-600 dark:bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-gray-600 dark:bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0.4s" }}
                        ></div>
                      </div>
                    </div>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Input Area */}
        <GlassMorphPanel className="p-6 border-t border-gray-200/20 dark:border-gray-800/20">
          <form onSubmit={handleSendMessage} className="space-y-3">
            {/* File Preview */}
            {filePreview && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="relative bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-400/30 rounded-lg p-3 flex items-center justify-between backdrop-blur-sm"
              >
                <div className="flex items-center gap-3 flex-1">
                  <img
                    src={filePreview}
                    alt="preview"
                    className="h-12 w-12 object-cover rounded border border-cyan-400/50"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                      {selectedFile?.name}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {((selectedFile?.size ?? 0) / 1024).toFixed(2)} KB
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleRemoveFile}
                  className="ml-2 p-1 hover:bg-red-500/30 rounded transition-colors"
                >
                  <X size={18} className="text-gray-600 dark:text-gray-400" />
                </button>
              </motion.div>
            )}

            {/* PDF File Preview */}
            {selectedFile && !filePreview && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="relative bg-gradient-to-r from-red-500/10 to-pink-500/10 border border-red-400/30 rounded-lg p-3 flex items-center justify-between backdrop-blur-sm"
              >
                <div className="flex items-center gap-3 flex-1">
                  <div className="h-12 w-12 bg-gradient-to-br from-red-500 to-pink-500 rounded flex items-center justify-center text-white font-bold text-xs">
                    PDF
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                      {selectedFile?.name}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {((selectedFile?.size ?? 0) / (1024 * 1024)).toFixed(2)}{" "}
                      MB
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleRemoveFile}
                  className="ml-2 p-1 hover:bg-red-500/30 rounded transition-colors"
                >
                  <X size={18} className="text-gray-600 dark:text-gray-400" />
                </button>
              </motion.div>
            )}

            <div className="flex gap-2 bg-gradient-to-r from-gray-100/50 dark:from-gray-800/50 to-gray-100/30 dark:to-gray-800/30 rounded-xl p-3 border border-gray-200/50 dark:border-gray-700/50 focus-within:ring-2 focus-within:ring-cyan-400/50 backdrop-blur-sm transition-all">
              <textarea
                ref={textareaRef}
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  autoResizeTextarea();
                }}
                onKeyPress={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage(e as any);
                  }
                }}
                placeholder="Ask me about Anurag University... (Shift+Enter for new line)"
                className="flex-1 bg-transparent outline-none text-gray-900 dark:text-gray-100 placeholder-gray-600 dark:placeholder-gray-400 resize-none max-h-24 text-sm"
                rows={1}
              />
              <input
                ref={fileInputRef}
                type="file"
                onChange={handleFileSelect}
                accept="image/*,.pdf"
                className="hidden"
              />
              <motion.button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-3 py-2 rounded-lg font-semibold shadow-md transition-all flex items-center justify-center bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:shadow-lg hover:shadow-green-500/50 border border-green-400/50"
                title="Upload File (Image or PDF)"
              >
                <Upload size={18} />
              </motion.button>
              <motion.button
                type="button"
                onClick={handleVoiceInput}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-3 py-2 rounded-lg font-semibold shadow-md transition-all flex items-center justify-center border ${
                  isRecording
                    ? "bg-gradient-to-r from-red-500 to-pink-500 text-white hover:shadow-lg hover:shadow-red-500/50 border-red-400/50 animate-pulse"
                    : "bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:shadow-lg hover:shadow-blue-500/50 border-blue-400/50"
                }`}
                title="Voice Input"
              >
                {isRecording ? <MicOff size={18} /> : <Mic size={18} />}
              </motion.button>
              <motion.button
                type="submit"
                disabled={(!inputValue.trim() && !selectedFile) || isLoading}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-gradient-to-r from-cyan-500 via-cyan-400 to-blue-500 text-white rounded-lg font-semibold shadow-md hover:shadow-lg hover:shadow-cyan-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center border border-cyan-400/50 animate-glow-pulse"
              >
                {isLoading ? (
                  <Loader size={18} className="animate-spin" />
                ) : (
                  <Send size={18} />
                )}
              </motion.button>
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 text-center">
              AnuragBot can make mistakes. Always verify important information.
            </p>
          </form>
        </GlassMorphPanel>
      </div>
    </div>
  );
};

export default ChatWindow;
