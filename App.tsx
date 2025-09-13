import React, { useState } from 'react';
import { DUMMY_CONVERSATIONS } from './constants';
import ChatListScreen from './screens/ChatListScreen';
import ChatWindowScreen from './screens/ChatWindowScreen';
import NewChatScreen from './screens/NewChatScreen';

const MessageSquareIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mb-4 text-gray-600" {...props}>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
    </svg>
);

const App: React.FC = () => {
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
  const [isCreatingNewChat, setIsCreatingNewChat] = useState<boolean>(false);

  const handleSelectChat = (conversationId: string) => {
    setSelectedConversationId(conversationId);
    setIsCreatingNewChat(false);
  };

  const handleBackToList = () => {
    setSelectedConversationId(null);
    setIsCreatingNewChat(false);
  };

  const handleNewChat = () => {
    setSelectedConversationId(null);
    setIsCreatingNewChat(true);
  };

  const renderRightPanel = () => {
    if (isCreatingNewChat) {
      return <NewChatScreen onBack={handleBackToList} />;
    }

    const selectedConversation = DUMMY_CONVERSATIONS.find(c => c.id === selectedConversationId);
    if (selectedConversation) {
      return <ChatWindowScreen conversation={selectedConversation} onBack={handleBackToList} />;
    }

    // Placeholder for desktop when no chat is selected
    return (
      <div className="hidden md:flex h-full w-full flex-col items-center justify-center bg-gray-800 text-center p-8">
        <MessageSquareIcon />
        <h2 className="text-xl font-semibold text-gray-200">Select a conversation</h2>
        <p className="text-gray-400 mt-1">Choose from your existing conversations to start chatting or create a new one.</p>
      </div>
    );
  };

  return (
    <div className="h-full w-full flex items-center justify-center bg-black p-0 md:p-4">
      <div className="w-full h-full max-w-7xl mx-auto bg-black md:rounded-lg shadow-2xl overflow-hidden ring-1 ring-white/10 flex">
        {/* Left Panel: Chat List */}
        <aside className={`
            w-full md:w-[350px] md:flex-shrink-0 flex flex-col border-r border-gray-700 bg-black
            ${(selectedConversationId || isCreatingNewChat) ? 'hidden md:flex' : 'flex'}
        `}>
            <ChatListScreen
                conversations={DUMMY_CONVERSATIONS}
                onSelectChat={handleSelectChat}
                onNewChat={handleNewChat}
                selectedConversationId={selectedConversationId}
            />
        </aside>

        {/* Right Panel: Chat Window / New Chat / Placeholder */}
        <main className={`
            flex-1 flex flex-col bg-gray-800
            ${(selectedConversationId || isCreatingNewChat) ? 'flex' : 'hidden md:flex'}
        `}>
            {renderRightPanel()}
        </main>
      </div>
    </div>
  );
};

export default App;