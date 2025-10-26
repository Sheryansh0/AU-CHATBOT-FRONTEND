import { Copy, RotateCcw } from "lucide-react";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { Message } from "../store/chatStore";
import copy from "copy-to-clipboard";
import { GlassMorphPanel } from "./FuturisticEffects";

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === "user";

  const handleCopy = () => {
    copy(message.content);
    alert("Copied to clipboard!");
  };

  const handleRegenerate = () => {
    // This will be implemented in the parent component
    console.log("Regenerating...");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"} group`}
    >
      {isUser ? (
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="max-w-2xl bg-gradient-to-r from-cyan-500/80 to-blue-500/80 text-white rounded-2xl px-4 py-3 shadow-lg border border-cyan-400/50 backdrop-blur-sm hover:shadow-cyan-500/50 hover:shadow-lg transition-all duration-300 animate-glow-pulse"
        >
          {/* File Attachment Display */}
          {(message as any).file && (
            <div className="mb-3 bg-white/10 rounded-lg p-2 text-xs font-medium flex items-center gap-2 border border-white/20">
              {(message as any).file.type.startsWith("image/") ? (
                <>
                  <span>🖼️</span>
                  <span>{(message as any).file.name}</span>
                </>
              ) : (
                <>
                  <span>📄</span>
                  <span>{(message as any).file.name}</span>
                </>
              )}
            </div>
          )}

          <div className="prose-content text-sm leading-relaxed break-words">
            <p>{message.content}</p>
          </div>
        </motion.div>
      ) : (
        <GlassMorphPanel className="max-w-2xl px-4 py-3 border border-cyan-400/30 hover:border-cyan-400/60 transition-all">
          {/* File Attachment Display */}
          {(message as any).file && (
            <div className="mb-3 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-lg p-2 text-xs font-medium flex items-center gap-2 border border-cyan-400/30">
              {(message as any).file.type.startsWith("image/") ? (
                <>
                  <span>🖼️</span>
                  <span>{(message as any).file.name}</span>
                </>
              ) : (
                <>
                  <span>📄</span>
                  <span>{(message as any).file.name}</span>
                </>
              )}
            </div>
          )}

          <div className="prose-content text-sm leading-relaxed break-words text-gray-900 dark:text-gray-100">
            <ReactMarkdown
              components={{
                code({ node, inline, className, children, ...props }: any) {
                  const match = /language-(\w+)/.exec(className || "");
                  return !inline && match ? (
                    <SyntaxHighlighter
                      style={atomOneDark}
                      language={match[1]}
                      PreTag="div"
                      {...props}
                    >
                      {String(children).replace(/\n$/, "")}
                    </SyntaxHighlighter>
                  ) : (
                    <code className={className} {...props}>
                      {children}
                    </code>
                  );
                },
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>

          {message.metadata?.sources && message.metadata.sources.length > 0 && (
            <div className="mt-3 pt-3 border-t border-cyan-400/20 text-xs opacity-75">
              <strong className="text-cyan-400">Sources:</strong>
              <ul className="mt-1 space-y-1">
                {message.metadata.sources.map((source, idx) => (
                  <li key={idx}>
                    <a
                      href={source.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-400 hover:text-cyan-300 underline"
                    >
                      {source.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleCopy}
              className="p-1.5 rounded hover:bg-cyan-500/20 hover:text-cyan-400 transition-colors border border-cyan-400/20 hover:border-cyan-400/50"
              title="Copy message"
            >
              <Copy size={16} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleRegenerate}
              className="p-1.5 rounded hover:bg-cyan-500/20 hover:text-cyan-400 transition-colors border border-cyan-400/20 hover:border-cyan-400/50"
              title="Regenerate response"
            >
              <RotateCcw size={16} />
            </motion.button>
          </div>
        </GlassMorphPanel>
      )}
    </motion.div>
  );
};

export default MessageBubble;
