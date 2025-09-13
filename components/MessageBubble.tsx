
import React from 'react';
import { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
  isCurrentUser: boolean;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isCurrentUser }) => {
  const bubbleClasses = isCurrentUser
    ? 'bg-brand-600 text-white self-end rounded-br-none'
    : 'bg-gray-700 text-gray-200 self-start rounded-bl-none';

  return (
    <div className={`flex w-full ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-xs md:max-w-md lg:max-w-2xl px-4 py-3 rounded-2xl shadow-md ${bubbleClasses}`}>
        <p className="text-sm">{message.text}</p>
        <p className={`text-xs mt-1 text-right ${isCurrentUser ? 'text-[rgba(88,251,161,1)]' : 'text-gray-400'}`}>
          {message.timestamp}
        </p>
      </div>
    </div>
  );
};

export default MessageBubble;
