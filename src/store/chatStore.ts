import { create } from "zustand";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  edited?: boolean;
  metadata?: {
    sources?: { uri: string; title: string }[];
  };
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  created_at: string;
  updated_at: string;
}

interface ChatStore {
  // State
  conversations: Conversation[];
  currentConversationId: string | null;
  isDarkMode: boolean;
  language: string;
  isLoading: boolean;
  error: string | null;

  // Actions
  setConversations: (conversations: Conversation[]) => void;
  setCurrentConversation: (id: string | null) => void;
  addConversation: (conversation: Conversation) => void;
  deleteConversation: (id: string) => void;
  toggleDarkMode: () => void;
  setLanguage: (lang: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  addMessage: (conversationId: string, message: Message) => void;
  getCurrentConversation: () => Conversation | null;
}

export const useChatStore = create<ChatStore>((set, get) => ({
  // Initial state
  conversations: [],
  currentConversationId: null,
  isDarkMode: localStorage.getItem("darkMode") === "true",
  language: localStorage.getItem("language") || "English",
  isLoading: false,
  error: null,

  // Actions
  setConversations: (conversations) => set({ conversations }),

  setCurrentConversation: (id) => {
    set({ currentConversationId: id });
  },

  addConversation: (conversation) =>
    set((state) => ({
      conversations: [conversation, ...state.conversations],
      currentConversationId: conversation.id,
    })),

  deleteConversation: (id) =>
    set((state) => ({
      conversations: state.conversations.filter((c) => c.id !== id),
      currentConversationId:
        state.currentConversationId === id ? null : state.currentConversationId,
    })),

  toggleDarkMode: () =>
    set((state) => {
      const newDarkMode = !state.isDarkMode;
      localStorage.setItem("darkMode", String(newDarkMode));
      return { isDarkMode: newDarkMode };
    }),

  setLanguage: (lang) => {
    localStorage.setItem("language", lang);
    set({ language: lang });
  },

  setLoading: (loading) => set({ isLoading: loading }),

  setError: (error) => set({ error }),

  addMessage: (conversationId, message) =>
    set((state) => ({
      conversations: state.conversations.map((conv) =>
        conv.id === conversationId
          ? { ...conv, messages: [...conv.messages, message] }
          : conv
      ),
    })),

  getCurrentConversation: () => {
    const state = get();
    return (
      state.conversations.find((c) => c.id === state.currentConversationId) ||
      null
    );
  },
}));
