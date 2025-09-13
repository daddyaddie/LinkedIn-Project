import React, { useState, useEffect, useRef } from 'react';
import { Conversation, User, Message } from '../types';
import { CURRENT_USER_ID } from '../constants';
import MessageBubble from '../components/MessageBubble';
// Replaced IconButton with native button + inline SVG
import { getSummary, getSmartReplies } from '../services/geminiService';

const SparklesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/><path d="M18 10h.01"/><path d="m22 12-4.24-4.24"/><path d="m14.24 19.76 4.24-4.24"/><path d="M10 18h.01"/><path d="M12 22 7.76 17.76"/><path d="m4.24 14.24 4.24-4.24"/></svg>
);
const BookTextIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M12 7h2"/><path d="M12 11h4"/><path d="M8 15h6"/></svg>
);
const SendIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
);

interface ChatWindowScreenProps {
  conversation: Conversation;
  onBack: () => void;
}

const ChatWindowScreen: React.FC<ChatWindowScreenProps> = ({ conversation, onBack }) => {
  const [messages, setMessages] = useState<Message[]>(conversation.messages);
  const [newMessage, setNewMessage] = useState('');
  const [summary, setSummary] = useState('');
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);
  const [smartReplies, setSmartReplies] = useState<string[]>([]);
  const [isLoadingReplies, setIsLoadingReplies] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const otherParticipant = conversation.participants.find(p => p.id !== CURRENT_USER_ID) as User;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    // Reset state when conversation changes
    setMessages(conversation.messages);
    setSummary('');
    setSmartReplies([]);
    setNewMessage('');
  }, [conversation]);

  useEffect(scrollToBottom, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() === '') return;

    const msg: Message = {
      id: `msg-${Date.now()}`,
      senderId: CURRENT_USER_ID,
      text: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages([...messages, msg]);
    setNewMessage('');
    setSmartReplies([]);
  };

  const handleSummarize = async () => {
    setIsLoadingSummary(true);
    setSummary('');
    const result = await getSummary(messages);
    setSummary(result);
    setIsLoadingSummary(false);
  };

  const handleSmartReply = async () => {
    setIsLoadingReplies(true);
    setSmartReplies([]);
    const lastMessage = messages[messages.length - 1];
    if (lastMessage && lastMessage.senderId !== CURRENT_USER_ID) {
        const replies = await getSmartReplies(lastMessage);
        setSmartReplies(replies);
    }
    setIsLoadingReplies(false);
  };

  const useSmartReply = (reply: string) => {
    setNewMessage(reply);
    setSmartReplies([]);
  };

  return (
  <div className="flex flex-col h-full bg-gray-800">
  <header className="flex items-center p-4 border-b border-gray-700 shadow-md bg-black flex-shrink-0">
        <button
          onClick={onBack}
          aria-label="Back to chat list"
          className="md:hidden p-2 rounded-full text-gray-400 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-opacity-50 transition-colors"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
            <path d="m12 19-7-7 7-7"/>
            <path d="M19 12H5"/>
          </svg>
        </button>
        <img src={otherParticipant.avatarUrl} alt={otherParticipant.name} className="w-10 h-10 rounded-full object-cover ml-4 md:ml-0" />
        <h2 className="ml-4 text-lg font-semibold text-white">{otherParticipant.name}</h2>
      </header>

  <div className="p-4 bg-black border-b border-gray-700 flex items-center justify-start gap-4 flex-shrink-0">
        <button onClick={handleSummarize} className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-white bg-gray-700 rounded-full hover:bg-gray-600 transition-colors">
            <BookTextIcon className="w-4 h-4"/> Summarize Thread
        </button>
        <button onClick={handleSmartReply} className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-white bg-gray-700 rounded-full hover:bg-gray-600 transition-colors">
            <SparklesIcon className="w-4 h-4" /> Smart Reply
        </button>
      </div>

      <main className="flex-1 overflow-y-auto p-4 space-y-4">
        {isLoadingSummary && <div className="p-4 text-center text-gray-400">Generating summary...</div>}
        {summary && (
            <div className="p-4 m-4 bg-gray-700 rounded-lg text-sm text-gray-200">
                <h4 className="font-bold mb-2">Conversation Summary</h4>
                <p>{summary}</p>
            </div>
        )}
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} isCurrentUser={msg.senderId === CURRENT_USER_ID} />
        ))}
        <div ref={messagesEndRef} />
      </main>

  <footer className="p-4 bg-black border-t border-gray-700 flex-shrink-0">
        {isLoadingReplies && <div className="text-center text-gray-400 text-sm mb-2">Thinking of replies...</div>}
        {smartReplies.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-2">
                {smartReplies.map((reply, index) => (
                    <button key={index} onClick={() => useSmartReply(reply)} className="px-3 py-1.5 text-sm bg-brand-700 text-white rounded-full hover:bg-brand-600 transition-colors">
                        {reply}
                    </button>
                ))}
            </div>
        )}
        <form onSubmit={handleSendMessage} className="flex items-center space-x-3">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 w-full px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
          <button type="submit" title="Send message" className="p-3 bg-brand-600 rounded-full text-white hover:bg-brand-700 disabled:bg-gray-600 transition-colors" disabled={!newMessage.trim()}>
            <SendIcon className="w-6 h-6"/>
          </button>
        </form>
      </footer>
    </div>
  );
};

export default ChatWindowScreen;