import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { getGeminiResponse } from '../utils/api';

export default function AITutorChat() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: 'Hello! I\'m your AI tutor. Feel free to ask me any academic questions, and I\'ll help you understand the concepts better. How can I assist you today?',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'auto', block: 'end' });
    }
  };

  useEffect(() => {
    // Use setTimeout to ensure DOM is updated before scrolling
    setTimeout(() => {
      scrollToBottom();
    }, 100);
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    const context = 'You are a friendly and helpful AI tutor for students. Provide clear, educational explanations. Use examples when helpful. Keep responses concise but informative.';
    const prompt = `As an AI tutor, please answer this student's question: "${input}"`;

    const response = await getGeminiResponse(prompt, context);

    // Clean up the response - remove common prefixes like "* Okay, I can help with that!"
    let cleanedText = response.error || response.text || 'I apologize, but I couldn\'t generate a response. Please try again.';
    
    // Remove prefixes that Gemini sometimes adds
    const prefixesToRemove = [
      /^\*\s*(Okay|OK|Sure|Great|Alright),?\s*I\s+can\s+help\s+with\s+that!?\s*/i,
      /^Okay,?\s*I\s+can\s+help\s+with\s+that!?\s*/i,
      /^\*\s*/,
    ];
    
    for (const prefix of prefixesToRemove) {
      cleanedText = cleanedText.replace(prefix, '').trim();
    }

    const assistantMessage = {
      id: Date.now() + 1,
      role: 'assistant',
      content: cleanedText,
    };

    setMessages((prev) => [...prev, assistantMessage]);
    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] }}
      whileHover={{ boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}
      className="glass rounded-xl sm:rounded-2xl p-2.5 sm:p-3 shadow-lg flex flex-col hover:shadow-2xl transition-shadow w-full h-[500px] sm:h-[calc(100vh-260px)] sm:max-h-[600px]"
    >
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="text-base sm:text-lg font-bold text-white mb-1.5 sm:mb-2 flex items-center gap-2"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          <Bot className="w-5 h-5 sm:w-6 sm:h-4 text-secondary-400" />
        </motion.div>
        AI Tutor Chat
      </motion.h2>

      <div className="flex-1 overflow-y-auto mb-2 space-y-1.5 sm:space-y-2 pr-2 scroll-smooth min-h-0 pb-2">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3, ease: [0.6, -0.05, 0.01, 0.99] }}
              className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {message.role === 'assistant' && (
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary-700/60 flex items-center justify-center flex-shrink-0 border border-secondary-400/40">
                  <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-secondary-400" />
                </div>
              )}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className={`max-w-[85%] sm:max-w-[75%] rounded-lg sm:rounded-xl px-2.5 py-1.5 sm:px-3 sm:py-2 shadow-sm ${
                  message.role === 'user'
                    ? 'bg-gradient-to-r from-primary-700 to-primary-600 text-white'
                    : 'bg-primary-700/50 text-primary-50 border border-secondary-400/30'
                }`}
              >
                <p className="text-xs sm:text-sm whitespace-pre-wrap break-words leading-relaxed">{message.content}</p>
              </motion.div>
              {message.role === 'user' && (
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-secondary-100 flex items-center justify-center flex-shrink-0">
                  <User className="w-4 h-4 sm:w-5 sm:h-5 text-secondary-600" />
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-3 justify-start"
          >
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary-700/60 flex items-center justify-center border border-secondary-400/40">
              <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-secondary-400" />
            </div>
            <div className="bg-primary-700/50 rounded-lg sm:rounded-xl px-3 py-2 border border-secondary-400/30">
              <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 text-secondary-400 animate-spin" />
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="flex gap-2 flex-shrink-0 pt-2 border-t border-primary-500/40 mt-auto">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask me anything..."
          className="flex-1 px-3 py-2 text-xs sm:text-sm border border-secondary-400/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-400 focus:border-secondary-400 bg-primary-700/50 text-white placeholder-primary-200"
          disabled={loading}
        />
        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          className="px-3 sm:px-4 py-2 bg-gradient-to-r from-primary-700 to-primary-600 text-white rounded-lg hover:from-primary-800 hover:to-primary-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 flex-shrink-0 shadow-md hover:shadow-lg border border-secondary-400/40"
        >
          <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      </div>
    </motion.div>
  );
}

