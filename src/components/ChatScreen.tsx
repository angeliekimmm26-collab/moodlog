import { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { SendIcon, PlusIcon, Sparkles } from './Icons';

interface ChatScreenProps {
  chatMessages: ChatMessage[];
  onAddMessage: (msg: ChatMessage) => void;
}

export default function ChatScreen({ chatMessages, onAddMessage }: ChatScreenProps) {
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto scroll chat to bottom when message or typing state updates
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatMessages, isTyping]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    // Create user message object
    const now = new Date();
    const timeString = now.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: text,
      timestamp: timeString,
    };

    onAddMessage(userMsg);
    setInputValue('');
    setIsTyping(true);

    // Call server API route `/api/chat`
    try {
      const chatHistoryForAPI = [...chatMessages, userMsg];
      
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ messages: chatHistoryForAPI }),
      });

      if (!response.ok) {
        throw new Error('API server error');
      }

      const data = await response.json();
      
      // Append bot response to list
      const botResponseMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: data.text,
        timestamp: new Date().toLocaleTimeString('id-ID', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }),
      };
      
      onAddMessage(botResponseMsg);
    } catch (error) {
      console.error('Chat endpoint error:', error);
      // Construct a safe offline fallback
      const errorResponseMsg: ChatMessage = {
        id: `bot-err-${Date.now()}`,
        sender: 'bot',
        text: 'Maaf, sepertinya jaringanku sedang lambat. Tapi aku tetap di sini untuk mendengarkan cerita hebatmu. Cobalah ambil napas sesaat! 🌱',
        timestamp: new Date().toLocaleTimeString('id-ID', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }),
      };
      onAddMessage(errorResponseMsg);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSuggestionClick = (promptText: string) => {
    handleSendMessage(promptText);
  };

  const SUGGESTED_CHATS = [
    { label: 'Latihan pernapasan 🌬️', fullText: 'Tolong latih aku melakukan pernapasan rileks sejenak' },
    { label: 'Ceritakan lelucon 😄', fullText: 'Boleh berikan lelucon ringan atau kata-kata penyemangat lucu untuk hari ini?' },
    { label: 'Musik relaksasi 🎵', fullText: 'Tolong beri rekomendasi musik atau suara alam untuk menenangkan pikiranku' },
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)] max-w-lg mx-auto">
      {/* Bot Messages Canvas */}
      <div
        ref={scrollRef}
        className="flex-grow overflow-y-auto px-4 py-4 space-y-4 no-scrollbar pb-32"
      >
        {chatMessages.map((msg) => {
          const isBot = msg.sender === 'bot';
          return (
            <div
              key={msg.id}
              className={`flex flex-col max-w-[85%] ${
                isBot ? 'items-start self-start' : 'items-end self-end ml-auto'
              } animate-in fade-in duration-300`}
            >
              <div
                className={`p-4 rounded-2xl shadow-sm border ${
                  isBot
                    ? 'bg-primary-container/20 text-slate-800 rounded-tl-none border-primary/5'
                    : 'bg-primary text-white rounded-tr-none border-transparent'
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
              </div>
              <span className={`text-[10px] mt-1 text-slate-400 font-medium px-1`}>
                {msg.timestamp}
              </span>
            </div>
          );
        })}

        {/* Dynamic Typing Indicator */}
        {isTyping && (
          <div className="flex items-center gap-2 px-4 py-3 bg-primary-container/10 border border-primary/5 rounded-2xl w-fit shadow-sm animate-pulse">
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 bg-primary rounded-full dot-flashing"></div>
              <div className="w-1.5 h-1.5 bg-primary rounded-full dot-flashing"></div>
              <div className="w-1.5 h-1.5 bg-primary rounded-full dot-flashing"></div>
            </div>
            <span className="text-xs font-semibold text-primary">Sahabat AI sedang berpikir...</span>
          </div>
        )}
      </div>

      {/* Suggested quick prompt chips + input pad spacing wrapped nicely */}
      <div className="fixed bottom-20 left-0 right-0 max-w-lg mx-auto px-4 pb-2 z-40 bg-gradient-to-t from-background via-background/95 to-transparent pt-10">
        {/* Floating prompt suggestion chips */}
        <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-none no-scrollbar">
          {SUGGESTED_CHATS.map((chip, idx) => (
            <button
              key={idx}
              id={`chat-sugg-${idx}`}
              onClick={() => handleSuggestionClick(chip.fullText)}
              className="whitespace-nowrap px-4 py-2 rounded-full border border-primary/10 bg-white hover:bg-primary-container hover:text-on-primary-container text-primary font-bold text-xs shadow-sm transition-all focus:outline-none cursor-pointer"
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* Dynamic Glass-Input box */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputValue);
          }}
          className="glass-input p-2 rounded-full shadow-lg flex items-center gap-2 w-full border border-primary/15"
        >
          <button
            type="button"
            className="p-2.5 text-primary/40 hover:text-primary transition-colors cursor-pointer"
            title="Tambah Aktivitas"
            onClick={() => handleSuggestionClick('Bagikan satu tips kesehatan mental singkat')}
          >
            <Sparkles className="w-5 h-5" />
          </button>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="flex-grow bg-transparent border-none outline-none focus:ring-0 text-slate-800 text-sm placeholder:text-slate-400 px-2 py-1.5 focus:outline-none"
            placeholder="Tulis pesanmu di sini..."
          />
          <button
            type="submit"
            disabled={!inputValue.trim()}
            className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-all ${
              inputValue.trim()
                ? 'bg-primary text-white hover:brightness-110 active:scale-90 cursor-pointer'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <SendIcon className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
