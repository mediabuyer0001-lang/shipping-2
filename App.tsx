import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Header } from './components/Header';
import { MessageBubble, TypingIndicator } from './components/MessageBubble';
import { ChatInput } from './components/ChatInput';
import { Message, GeminiContent } from './types';
import { getBotResponse } from './services/geminiService';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "أهلاً بك في خدمات ابناء عبود للنقل البحري والجوي! كيف يمكنني مساعدتك اليوم؟ يمكنك سؤالي عن تتبع شحنة، حجز خدمة جديدة، أو أي استفسار آخر.",
      sender: 'bot',
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const chatHistoryRef = useRef<GeminiContent[]>([]);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll to the bottom whenever messages change
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = useCallback(async (text: string) => {
    // Add user message to UI
    const userMessage: Message = { id: Date.now(), text, sender: 'user' };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    // Add user message to history for Gemini
    chatHistoryRef.current.push({ role: 'user', parts: [{ text }] });
    
    try {
      const botResponseText = await getBotResponse(chatHistoryRef.current, text);
      
      // Add bot response to history
      chatHistoryRef.current.push({ role: 'model', parts: [{ text: botResponseText }] });

      const botMessage: Message = { id: Date.now() + 1, text: botResponseText, sender: 'bot' };
      setMessages((prev) => [...prev, botMessage]);

    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(errorMessage);
      const errorBotMessage: Message = { 
        id: Date.now() + 1, 
        text: "عذراً، حدث خطأ ما. يرجى المحاولة مرة أخرى.", 
        sender: 'bot' 
      };
      setMessages((prev) => [...prev, errorBotMessage]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="flex flex-col h-screen max-w-2xl mx-auto bg-gray-50 shadow-2xl">
      <div className="flex flex-col h-full bg-cover" style={{backgroundImage: "url('https://i.pinimg.com/736x/8c/98/99/8c98994518b575bfd8c949e91d20548b.jpg')"}}>
        <Header />
        <div ref={chatContainerRef} className="flex-grow p-4 overflow-y-auto">
          <div className="flex flex-col space-y-2">
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            {isLoading && <TypingIndicator />}
            {error && <div className="text-red-500 self-center p-2 bg-red-100 rounded">{error}</div>}
          </div>
        </div>
        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default App;