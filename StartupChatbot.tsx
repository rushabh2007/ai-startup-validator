import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import {
  Bot,
  X,
  Minimize2,
  Maximize2,
  Send,
  Trash2,
  Copy,
  Check,
  RotateCcw,
  Sparkles,
  Paperclip,
  AlertCircle,
  ChevronDown,
  Lightbulb,
  DollarSign,
  PieChart,
  ShieldAlert,
  Zap,
} from 'lucide-react';
import { ValidationReport } from '../types';
import { sendChatMessage, ChatMessageParam } from '../services/api';

interface StartupChatbotProps {
  reportContext?: ValidationReport | null;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  isError?: boolean;
}

const STORAGE_KEY = 'ai_startup_assistant_chat_history_v1';

const SUGGESTION_CHIPS = [
  { label: '💰 Revenue Model Optimization', query: 'How can I optimize the pricing tiers and unit economics for this startup idea?', icon: DollarSign },
  { label: '📊 VC Pitch Deck Outline', query: 'Draft a 10-slide VC pitch deck outline tailored specifically to this report.', icon: PieChart },
  { label: '🛡️ Competitive Moat Strategy', query: 'What competitive moat and market gap strategies should I deploy against incumbents?', icon: ShieldAlert },
  { label: '⚡ 2-Week Lean MVP Roadmap', query: 'Define a 2-week MVP feature roadmap focusing purely on essential validation loops.', icon: Zap },
];

export const StartupChatbot: React.FC<StartupChatbotProps> = ({ reportContext }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [attachContext, setAttachContext] = useState(true);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to parse chat history from localStorage', e);
    }
    return [
      {
        id: 'welcome-msg',
        role: 'assistant',
        content: `👋 **Welcome to VentureBot AI!** I am your dedicated Venture Capital & Startup Architect Assistant.

I can help you analyze **business models, unit economics, VC pitch deck slides, GTM strategies, competitor moats, and MVP prioritization**.

${reportContext ? `📎 **Active Context Loaded:** *${reportContext.idea.substring(0, 70)}...*` : ''}

How can I assist your startup journey today?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ];
  });

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch (e) {
      console.error('Failed to save chat history to localStorage', e);
    }
  }, [messages]);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isMinimized, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputMessage).trim();
    if (!query || isLoading) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInputMessage('');
    setIsLoading(true);

    try {
      const apiHistory: ChatMessageParam[] = newMessages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await sendChatMessage(
        apiHistory,
        attachContext ? reportContext : null
      );

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: res.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content: `⚠️ **Connection Error:** Unable to reach the AI Startup Engine (${err.message || 'Network Timeout'}). Please verify your connection or try again.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isError: true,
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegenerate = async () => {
    const lastUserIndex = [...messages].reverse().findIndex((m) => m.role === 'user');
    if (lastUserIndex === -1 || isLoading) return;

    const actualIndex = messages.length - 1 - lastUserIndex;
    const lastUserMsg = messages[actualIndex];

    const prunedMessages = messages.slice(0, actualIndex + 1);
    setMessages(prunedMessages);
    setIsLoading(true);

    try {
      const apiHistory: ChatMessageParam[] = prunedMessages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await sendChatMessage(
        apiHistory,
        attachContext ? reportContext : null
      );

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: res.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content: `⚠️ **Regenerate Error:** ${err.message || 'Failed to regenerate response.'}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isError: true,
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClearHistory = () => {
    if (window.confirm('Clear all conversation history?')) {
      const initial: ChatMessage[] = [
        {
          id: `welcome-${Date.now()}`,
          role: 'assistant',
          content: 'Chat history cleared. How can VentureBot AI help you now?',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ];
      setMessages(initial);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Toggle Button */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setIsOpen(true);
            setIsMinimized(false);
          }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-full shadow-[0_8px_30px_rgba(124,58,237,0.4)] border border-purple-400/30 cursor-pointer font-medium text-sm transition-all duration-200 group"
          aria-label="Open AI Startup Assistant"
        >
          <div className="relative flex items-center justify-center">
            <Bot className="w-6 h-6 text-white group-hover:rotate-12 transition-transform" />
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
          </div>
          <span className="hidden sm:inline font-semibold tracking-wide">VentureBot AI</span>
          <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
        </motion.button>
      )}

      {/* Chat Panel Modal / Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className={`fixed z-50 flex flex-col bg-slate-900/95 dark:bg-slate-900/95 light:bg-white/95 backdrop-blur-xl border border-purple-500/30 dark:border-purple-500/30 light:border-slate-300 shadow-2xl rounded-2xl overflow-hidden transition-all duration-300 ${
              isMinimized
                ? 'bottom-6 right-6 w-80 h-16 cursor-pointer'
                : isExpanded
                ? 'inset-4 md:inset-10 w-auto h-auto'
                : 'bottom-6 right-6 w-[calc(100vw-2rem)] sm:w-[450px] h-[640px] max-h-[85vh]'
            }`}
          >
            {/* Header */}
            <div
              onClick={() => isMinimized && setIsMinimized(false)}
              className="flex items-center justify-between px-4 py-3 bg-slate-950/80 dark:bg-slate-950/80 light:bg-slate-100 border-b border-purple-500/20 dark:border-purple-500/20 light:border-slate-200 select-none cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="relative p-2 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white shadow-md">
                  <Bot className="w-5 h-5" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-slate-950"></span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight">
                      VentureBot AI
                    </h3>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                      Gemini 3.6
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 dark:text-slate-400 light:text-slate-600 flex items-center gap-1">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    Startup Advisor Online
                  </p>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={handleClearHistory}
                  title="Clear Chat History"
                  className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  title={isMinimized ? 'Restore' : 'Minimize'}
                  className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                >
                  {isMinimized ? <ChevronDown className="w-4 h-4 rotate-180" /> : <Minimize2 className="w-4 h-4" />}
                </button>
                {!isMinimized && (
                  <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    title={isExpanded ? 'Compress' : 'Maximize'}
                    className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer hidden sm:block"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                )}
                <button
                  onClick={() => setIsOpen(false)}
                  title="Close Assistant"
                  className="p-1.5 text-slate-400 hover:text-white hover:bg-rose-500/20 rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Active Context Banner */}
                {reportContext && (
                  <div className="px-3 py-2 bg-purple-950/40 dark:bg-purple-950/40 light:bg-purple-50 border-b border-purple-500/20 dark:border-purple-500/20 light:border-purple-200 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 truncate pr-2">
                      <Paperclip className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                      <span className="text-slate-300 dark:text-slate-300 light:text-purple-950 truncate font-medium">
                        Context: <strong className="text-purple-300 dark:text-purple-300 light:text-purple-700">{reportContext.idea.substring(0, 45)}...</strong>
                      </span>
                      <span className="px-1.5 py-0.2 rounded bg-purple-500/20 text-purple-300 text-[10px] shrink-0 font-bold">
                        Score: {reportContext.startupScore?.overallScore}/100
                      </span>
                    </div>
                    <button
                      onClick={() => setAttachContext(!attachContext)}
                      className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-colors cursor-pointer shrink-0 ${
                        attachContext
                          ? 'bg-purple-600 text-white hover:bg-purple-500'
                          : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                      }`}
                    >
                      {attachContext ? 'Attached' : 'Detached'}
                    </button>
                  </div>
                )}

                {/* Messages Feed */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 text-sm font-sans scrollbar-thin scrollbar-thumb-slate-700">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      {msg.role === 'assistant' && (
                        <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shrink-0 shadow-md mt-1">
                          <Bot className="w-4 h-4" />
                        </div>
                      )}

                      <div className={`group relative max-w-[85%] ${msg.role === 'user' ? 'order-1' : 'order-2'}`}>
                        <div
                          className={`p-3.5 rounded-2xl shadow-sm ${
                            msg.role === 'user'
                              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-br-none'
                              : msg.isError
                              ? 'bg-rose-950/80 dark:bg-rose-950/80 light:bg-rose-50 text-rose-200 border border-rose-500/40 rounded-bl-none'
                              : 'bg-slate-800/90 dark:bg-slate-800/90 light:bg-slate-100 text-slate-100 dark:text-slate-100 light:text-slate-900 border border-slate-700/50 dark:border-slate-700/50 light:border-slate-200 rounded-bl-none'
                          }`}
                        >
                          {msg.role === 'assistant' ? (
                            <div className="prose prose-invert light:prose-slate max-w-none text-xs sm:text-sm leading-relaxed overflow-x-auto">
                              <Markdown>{msg.content}</Markdown>
                            </div>
                          ) : (
                            <p className="whitespace-pre-wrap text-xs sm:text-sm leading-relaxed">{msg.content}</p>
                          )}
                        </div>

                        {/* Action buttons on hover */}
                        <div className={`flex items-center gap-2 mt-1 text-[10px] text-slate-400 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <span>{msg.timestamp}</span>
                          {msg.role === 'assistant' && (
                            <>
                              <button
                                onClick={() => handleCopyText(msg.content, msg.id)}
                                className="hover:text-purple-300 transition-colors cursor-pointer flex items-center gap-0.5"
                                title="Copy response"
                              >
                                {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                                <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Typing / Loading state */}
                  {isLoading && (
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shrink-0 shadow-md">
                        <Bot className="w-4 h-4 animate-spin" />
                      </div>
                      <div className="p-3.5 rounded-2xl bg-slate-800/90 dark:bg-slate-800/90 light:bg-slate-100 border border-slate-700/50 rounded-bl-none flex items-center gap-2 text-xs text-purple-300">
                        <span className="flex gap-1">
                          <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce"></span>
                          <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce delay-150"></span>
                          <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce delay-300"></span>
                        </span>
                        <span className="font-mono text-slate-400">Synthesizing Venture Strategy...</span>
                      </div>
                    </div>
                  )}

                  <div ref={chatEndRef} />
                </div>

                {/* Suggestion Chips */}
                {messages.length < 3 && !isLoading && (
                  <div className="px-3 py-2 bg-slate-950/40 dark:bg-slate-950/40 light:bg-slate-50 border-t border-slate-800 dark:border-slate-800 light:border-slate-200">
                    <p className="text-[11px] text-slate-400 dark:text-slate-400 light:text-slate-600 mb-1.5 flex items-center gap-1 font-semibold uppercase tracking-wider">
                      <Lightbulb className="w-3 h-3 text-amber-400" /> Suggested Prompts
                    </p>
                    <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                      {SUGGESTION_CHIPS.map((chip, idx) => {
                        const Icon = chip.icon;
                        return (
                          <button
                            key={idx}
                            onClick={() => handleSendMessage(chip.query)}
                            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800/90 dark:bg-slate-800/90 light:bg-white hover:bg-purple-600 hover:text-white border border-slate-700/60 dark:border-slate-700/60 light:border-slate-300 text-xs text-slate-300 dark:text-slate-300 light:text-slate-700 transition-all duration-150 whitespace-nowrap cursor-pointer shrink-0"
                          >
                            <Icon className="w-3 h-3 text-purple-400 group-hover:text-white" />
                            <span>{chip.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Footer Controls & Input Area */}
                <div className="p-3 bg-slate-950/90 dark:bg-slate-950/90 light:bg-slate-100 border-t border-slate-800 dark:border-slate-800 light:border-slate-200">
                  <div className="flex items-center justify-between mb-2">
                    <button
                      onClick={handleRegenerate}
                      disabled={isLoading || messages.length <= 1}
                      className="text-[11px] text-slate-400 hover:text-purple-300 disabled:opacity-30 disabled:hover:text-slate-400 transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Regenerate Last Answer</span>
                    </button>
                    <span className="text-[10px] text-slate-500 font-mono">Press Enter to send</span>
                  </div>

                  <div className="relative flex items-end gap-2 bg-slate-900 dark:bg-slate-900 light:bg-white border border-slate-700/80 dark:border-slate-700/80 light:border-slate-300 rounded-xl p-2 focus-within:border-purple-500 focus-within:ring-1 focus-within:ring-purple-500 transition-all">
                    <textarea
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Ask VentureBot about pricing, GTM, pitch deck, SWOT, or MVP..."
                      rows={2}
                      className="flex-1 bg-transparent text-slate-100 dark:text-slate-100 light:text-slate-900 text-xs sm:text-sm placeholder-slate-500 focus:outline-none resize-none scrollbar-none"
                    />
                    <button
                      onClick={() => handleSendMessage()}
                      disabled={!inputMessage.trim() || isLoading}
                      className="p-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 text-white disabled:opacity-40 disabled:cursor-not-allowed hover:from-purple-500 hover:to-indigo-500 transition-all cursor-pointer shrink-0 shadow-md"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
