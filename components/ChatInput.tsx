
import React, { useState } from 'react';
import { SendIcon } from './Icons';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isLoading) {
      onSendMessage(inputValue.trim());
      setInputValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-100 p-4 flex items-center sticky bottom-0">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="اكتب رسالتك هنا..."
        disabled={isLoading}
        className="flex-grow p-3 border rounded-full focus:outline-none focus:ring-2 focus:ring-emerald-500 transition duration-200 text-right"
        style={{ direction: 'rtl' }}
      />
      <button
        type="submit"
        disabled={isLoading}
        className="mr-3 bg-emerald-600 text-white p-3 rounded-full hover:bg-emerald-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
        aria-label="إرسال"
      >
        <SendIcon className="w-6 h-6" />
      </button>
    </form>
  );
};
