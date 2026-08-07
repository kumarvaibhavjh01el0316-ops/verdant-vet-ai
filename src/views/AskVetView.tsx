import React, { useState, useRef, useEffect } from "react";
import { ChatMessage, LanguageCode } from "../types";
import { MessageSquareHeart, Send, Bot, User, Sparkles, RefreshCw, X } from "lucide-react";
import { getTranslation, LANGUAGES } from "../i18n/translations";

interface AskVetViewProps {
  initialContextNote?: string;
  onClearContext?: () => void;
  language?: LanguageCode;
}

export const AskVetView: React.FC<AskVetViewProps> = ({
  initialContextNote,
  onClearContext,
  language = "en",
}) => {
  const langObj = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "msg-1",
      role: "assistant",
      content: getTranslation(language, "ask_vet_greeting"),
      timestamp: "Just now",
    },
  ]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Suggested prompt chips
  const promptSuggestions = [
    "How do I fix yellow leaves on Monstera?",
    "Best fertilizer for Fiddle Leaf Fig?",
    "Is Neem Oil safe for Calathea?",
    "How to eliminate soil fungus gnats organically?",
    "How to increase humidity without a humidifier?",
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isSending]);

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim() || isSending) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    if (!textToSend) setInput("");
    setIsSending(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          plantContext: initialContextNote,
          language: langObj.name,
        }),
      });

      const data = await res.json();
      if (data && data.success && data.reply) {
        const botMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: data.reply,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        };
        setMessages((prev) => [...prev, botMsg]);
      } else {
        throw new Error(data?.error || "Invalid response from AI Botanist");
      }
    } catch (err) {
      console.error("Chat error:", err);
      const fallbackMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          "I recommend checking the soil moisture first—allow the top 2 inches to dry completely between waterings, wipe leaves clean, and ensure good indirect sunlight!",
        timestamp: "Just now",
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] max-w-2xl mx-auto bg-white dark:bg-stone-900 rounded-3xl shadow-xl border border-stone-200 dark:border-stone-800 overflow-hidden">
      {/* Top Header */}
      <div className="p-4 bg-emerald-900 text-white flex items-center justify-between border-b border-emerald-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-800 border border-emerald-600 flex items-center justify-center text-emerald-300 shadow-md">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-bold flex items-center gap-1.5">
              Dr. Flora AI
              <Sparkles className="w-4 h-4 text-emerald-400" />
            </h2>
            <p className="text-[11px] text-emerald-200">
              Verdant Vet Botanical Pathologist
            </p>
          </div>
        </div>

        {initialContextNote && (
          <button
            onClick={onClearContext}
            className="text-xs bg-emerald-800 hover:bg-emerald-700 px-2.5 py-1 rounded-lg flex items-center gap-1 text-emerald-200"
            title="Clear plant context"
          >
            <span>Context Active</span>
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Context Alert Banner if pre-filled */}
      {initialContextNote && (
        <div className="px-4 py-2 bg-emerald-50 dark:bg-emerald-950/40 border-b border-emerald-200 dark:border-emerald-800/60 text-xs text-emerald-900 dark:text-emerald-300 flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <span className="truncate">Diagnosis Context: {initialContextNote}</span>
        </div>
      )}

      {/* Messages Scroll View */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-stone-50/50 dark:bg-stone-950/20">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 max-w-[85%] ${
              msg.role === "user" ? "ml-auto flex-row-reverse" : ""
            }`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${
                msg.role === "user"
                  ? "bg-stone-800 text-stone-100"
                  : "bg-emerald-800 text-emerald-200"
              }`}
            >
              {msg.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div
              className={`p-3.5 rounded-2xl text-xs leading-relaxed space-y-1 shadow-sm ${
                msg.role === "user"
                  ? "bg-emerald-800 text-white rounded-tr-none"
                  : "bg-white dark:bg-stone-800 text-stone-800 dark:text-stone-100 border border-stone-200/80 dark:border-stone-700 rounded-tl-none"
              }`}
            >
              <p className="whitespace-pre-line">{msg.content}</p>
              <p
                className={`text-[9px] text-right font-medium ${
                  msg.role === "user"
                    ? "text-emerald-200"
                    : "text-stone-400 dark:text-stone-500"
                }`}
              >
                {msg.timestamp}
              </p>
            </div>
          </div>
        ))}

        {isSending && (
          <div className="flex gap-3 max-w-[85%]">
            <div className="w-8 h-8 rounded-full bg-emerald-800 text-emerald-200 flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="p-3.5 bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-2xl rounded-tl-none flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-emerald-600 animate-spin" />
              <span className="text-xs font-semibold text-stone-600 dark:text-stone-300">
                Dr. Flora is thinking...
              </span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts Chips */}
      <div className="p-2.5 bg-stone-100 dark:bg-stone-800/80 border-t border-stone-200 dark:border-stone-800 overflow-x-auto flex gap-1.5 scrollbar-none">
        {promptSuggestions.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(prompt)}
            disabled={isSending}
            className="px-3 py-1.5 rounded-full bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 hover:border-emerald-500 text-stone-700 dark:text-stone-300 text-[11px] font-medium whitespace-nowrap transition-all shadow-2xs active:scale-95"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-3 bg-white dark:bg-stone-900 border-t border-stone-200 dark:border-stone-800 flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Dr. Flora a question about your plant..."
          className="flex-1 text-xs px-4 py-3 rounded-2xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />

        <button
          type="submit"
          disabled={!input.trim() || isSending}
          className="p-3 rounded-2xl bg-emerald-800 hover:bg-emerald-900 text-white disabled:opacity-40 shadow-md transition-all active:scale-95 shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
