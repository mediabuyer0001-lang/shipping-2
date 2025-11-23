
import React from 'react';
import { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
}

const formatText = (text: string) => {
    // Basic markdown for bold text **text** and lists * item
    const boldRegex = /\*\*(.*?)\*\*/g;
    const listRegex = /^\s*[\*-]\s*(.*)/gm;

    let formattedText = text
        .replace(boldRegex, '<strong>$1</strong>')
        .replace(listRegex, '<li class="ml-4 list-disc">$1</li>');

    // Add line breaks
    formattedText = formattedText.replace(/\n/g, '<br />');

    return { __html: formattedText };
};


export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.sender === 'user';

  const bubbleClasses = isUser
    ? 'bg-emerald-100 self-end'
    : 'bg-white self-start';
  
  const time = new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });

  return (
    <div
      className={`max-w-xs md:max-w-md lg:max-w-2xl rounded-lg p-3 shadow-sm my-1 text-gray-800 ${bubbleClasses}`}
      style={{ direction: 'rtl', textAlign: 'right' }}
    >
      <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={formatText(message.text)} />
      <div className="text-xs text-gray-400 mt-2 text-left">{time}</div>
    </div>
  );
};

export const TypingIndicator: React.FC = () => (
    <div className="bg-white self-start rounded-lg p-3 shadow-sm my-1 flex items-center space-x-2 space-x-reverse">
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
    </div>
)
