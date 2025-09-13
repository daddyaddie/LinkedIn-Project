import React from 'react';
import { Conversation, User } from '../types';
import { CURRENT_USER_ID } from '../constants';

interface ChatListItemProps {
  conversation: Conversation;
  onClick: () => void;
  isSelected: boolean;
}

const ChatListItem: React.FC<ChatListItemProps> = ({ conversation, onClick, isSelected }) => {
  const otherParticipant = conversation.participants.find(p => p.id !== CURRENT_USER_ID) as User;
  const lastMessage = conversation.messages[conversation.messages.length - 1];
  const selectedClasses = isSelected ? 'bg-brand-900/50' : 'hover:bg-gray-800';

  return (
    <li
      onClick={onClick}
      className={`flex items-center p-4 space-x-4 cursor-pointer rounded-lg transition-colors duration-200 ${selectedClasses}`}
    >
      <img src={otherParticipant.avatarUrl} alt={otherParticipant.name} className="w-12 h-12 rounded-full object-cover" />
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-center">
          <p className="font-semibold text-white truncate">{otherParticipant.name}</p>
          <p className="text-xs text-gray-400">{lastMessage.timestamp}</p>
        </div>
        <p className="text-sm text-gray-400 truncate">{lastMessage.text}</p>
      </div>
    </li>
  );
};

interface ChatListScreenProps {
  conversations: Conversation[];
  onSelectChat: (conversationId: string) => void;
  onNewChat: () => void;
  selectedConversationId: string | null;
}

const PlusIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M5 12h14"/><path d="M12 5v14"/></svg>
);


const ChatListScreen: React.FC<ChatListScreenProps> = ({ conversations, onSelectChat, onNewChat, selectedConversationId }) => {
  return (
  <div className="flex flex-col h-full bg-black">
      <header className="flex items-center justify-between p-4 border-b border-gray-700 shadow-md flex-shrink-0">
        <h1 className="text-2xl font-bold text-white">Chats</h1>
        <button
          onClick={onNewChat}
          className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-brand-600 rounded-full hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition-all"
        >
          <PlusIcon className="w-5 h-5"/>
          New Chat
        </button>
      </header>
      <main className="flex-1 overflow-y-auto">
        <ul className="p-2">
          {conversations.map(convo => (
            <ChatListItem
                key={convo.id}
                conversation={convo}
                onClick={() => onSelectChat(convo.id)}
                isSelected={convo.id === selectedConversationId}
            />
          ))}
        </ul>
      </main>
    </div>
  );
};

export default ChatListScreen;