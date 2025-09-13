
import React, { useState } from 'react';
// Using native button with inline SVG instead of IconButton
import { getIcebreaker } from '../services/geminiService';

const SparklesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/><path d="M18 10h.01"/><path d="m22 12-4.24-4.24"/><path d="m14.24 19.76 4.24-4.24"/><path d="M10 18h.01"/><path d="M12 22 7.76 17.76"/><path d="m4.24 14.24 4.24-4.24"/></svg>
);
const CopyIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
);


interface NewChatScreenProps {
  onBack: () => void;
}

const NewChatScreen: React.FC<NewChatScreenProps> = ({ onBack }) => {
  const [participantName, setParticipantName] = useState('');
  const [icebreaker, setIcebreaker] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerateIcebreaker = async () => {
    if (!participantName.trim()) {
        alert("Please enter a participant's name first.");
        return;
    };
    setIsLoading(true);
    setIcebreaker('');
    const result = await getIcebreaker(participantName);
    setIcebreaker(result);
    setIsLoading(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(icebreaker);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
  <div className="flex flex-col h-full bg-black">
      <header className="flex items-center p-4 border-b border-gray-700 shadow-md">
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
        <h1 className="text-xl font-bold text-white ml-4 md:ml-0">Start New Chat</h1>
      </header>

      <main className="flex-1 p-6 space-y-6">
        <div>
          <label htmlFor="participantName" className="block text-sm font-medium text-gray-300 mb-2">
            Participant's Name
          </label>
          <input
            id="participantName"
            type="text"
            value={participantName}
            onChange={(e) => setParticipantName(e.target.value)}
            placeholder="e.g., Alex Johnson"
            className="w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>

        <div className="space-y-4">
            <button
            onClick={handleGenerateIcebreaker}
            disabled={isLoading || !participantName.trim()}
            className="w-full flex justify-center items-center gap-2 px-4 py-2 font-semibold text-white bg-gray-700 rounded-lg hover:bg-gray-600 disabled:bg-gray-800 disabled:cursor-not-allowed transition-colors"
            >
            <SparklesIcon className="w-5 h-5"/>
            {isLoading ? 'Generating...' : 'Generate Icebreaker'}
            </button>

            {icebreaker && (
                <div className="p-4 bg-gray-800 border border-gray-700 rounded-lg">
                    <p className="text-gray-200 italic">"{icebreaker}"</p>
                    <div className="text-right mt-2">
                        <button onClick={handleCopy} className="text-sm text-brand-400 hover:text-brand-300 flex items-center gap-1.5 ml-auto">
                            <CopyIcon className="w-4 h-4"/>
                            {copied ? 'Copied!' : 'Copy'}
                        </button>
                    </div>
                </div>
            )}
        </div>

        <button
          disabled={!participantName.trim()}
          onClick={() => alert(`Starting chat with ${participantName}... (Prototype)`)}
          className="w-full px-4 py-3 font-bold text-white bg-brand-600 rounded-lg hover:bg-brand-700 disabled:bg-brand-900 disabled:cursor-not-allowed transition-colors"
        >
          Start Chat
        </button>
      </main>
    </div>
  );
};

export default NewChatScreen;