'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import ResultCard from './ResultCard';

interface Message {
  role: 'user' | 'ai';
  type: 'text' | 'link';
  content: string;
  url?: string;
  vendor?: string;
}

export default function ChatWindow() {
  const { t } = useTranslation();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', type: 'text', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage })
      });

      const data = await response.json();

      if (data.messages) {
        const aiMessages = data.messages.map((m: any) => ({
          role: 'ai',
          type: m.type,
          content: m.content || m.title,
          url: m.url,
          vendor: m.vendor
        }));
        setMessages(prev => [...prev, ...aiMessages]);
      }
    } catch (error) {
      console.error('Chat error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[600px] w-full max-w-4xl glass rounded-2xl overflow-hidden">
      {/* Chat History */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
            <Bot size={48} className="text-ai-purple animate-pulse" />
            <p className="text-xl font-medium">{t('welcome')}</p>
          </div>
        )}

        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`p-2 rounded-full ${msg.role === 'user' ? 'bg-white/10' : 'bg-ai-purple/20'}`}>
                  {msg.role === 'user' ? <User size={20} /> : <Bot size={20} className="text-ai-purple" />}
                </div>

                {msg.type === 'text' ? (
                  <div className={`p-4 rounded-2xl ${msg.role === 'user' ? 'glass-white rounded-tr-none' : 'glass-purple rounded-tl-none'}`}>
                    <p className="text-white">{msg.content}</p>
                  </div>
                ) : (
                  <div className="w-full sm:w-80">
                    <ResultCard title={msg.content} url={msg.url!} vendor={msg.vendor} />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isLoading && (
          <div className="flex justify-start">
            <div className="glass-purple p-4 rounded-2xl rounded-tl-none flex gap-2">
              <span className="w-2 h-2 bg-ai-purple rounded-full animate-bounce" />
              <span className="w-2 h-2 bg-ai-purple rounded-full animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 bg-ai-purple rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-white/10 bg-white/5">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={t('search_placeholder')}
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-ai-purple/50 transition-all"
          />
          <button
            onClick={handleSend}
            disabled={isLoading}
            className="bg-ai-purple p-3 rounded-xl text-white hover:bg-opacity-80 transition-all disabled:opacity-50"
          >
            <Send size={24} />
          </button>
        </div>
      </div>
    </div>
  );
}
