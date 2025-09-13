
import { User, Conversation } from './types';

export const CURRENT_USER_ID = 'user-1';

export const USERS: Record<string, User> = {
  'user-1': { id: 'user-1', name: 'You', avatarUrl: 'https://picsum.photos/seed/you/100/100' },
  'user-2': { id: 'user-2', name: 'Alex Johnson', avatarUrl: 'https://picsum.photos/seed/alex/100/100' },
  'user-3': { id: 'user-3', name: 'Samantha Lee', avatarUrl: 'https://picsum.photos/seed/samantha/100/100' },
  'user-4': { id: 'user-4', name: 'Jordan Chen', avatarUrl: 'https://picsum.photos/seed/jordan/100/100' },
};

export const DUMMY_CONVERSATIONS: Conversation[] = [
  {
    id: 'convo-1',
    participants: [USERS['user-1'], USERS['user-2']],
    messages: [
      { id: 'msg-1-1', senderId: 'user-2', text: 'Hey, did you get a chance to look at the Q3 report draft?', timestamp: '10:30 AM' },
      { id: 'msg-1-2', senderId: 'user-1', text: 'Just finished it. Looks solid overall, but I have a few suggestions for the marketing slide.', timestamp: '10:31 AM' },
      { id: 'msg-1-3', senderId: 'user-2', text: 'Great! What are your thoughts? I want to finalize it by EOD.', timestamp: '10:32 AM' },
      { id: 'msg-1-4', senderId: 'user-1', text: 'The data visualization could be clearer. Maybe a bar chart instead of a pie chart for market share?', timestamp: '10:33 AM' },
      { id: 'msg-1-5', senderId: 'user-2', text: 'Good point. That would represent the comparison better. I\'ll make the change now. Anything else?', timestamp: '10:35 AM' },
    ],
  },
  {
    id: 'convo-2',
    participants: [USERS['user-1'], USERS['user-3']],
    messages: [
      { id: 'msg-2-1', senderId: 'user-3', text: 'Quick question - what\'s the status of the Phoenix project deployment?', timestamp: 'Yesterday' },
      { id: 'msg-2-2', senderId: 'user-1', text: 'We hit a small snag with the database migration, but the team is on it. We\'re still targeting a release tomorrow.', timestamp: 'Yesterday' },
      { id: 'msg-2-3', senderId: 'user-3', text: 'Okay, thanks for the update. Let me know if you need any help from my end.', timestamp: 'Yesterday' },
    ],
  },
  {
    id: 'convo-3',
    participants: [USERS['user-1'], USERS['user-4']],
    messages: [
      { id: 'msg-3-1', senderId: 'user-4', text: 'Lunch today?', timestamp: 'Yesterday' },
      { id: 'msg-3-2', senderId: 'user-1', text: 'Can\'t, swamped with deadlines. Maybe tomorrow?', timestamp: 'Yesterday' },
      { id: 'msg-3-3', senderId: 'user-4', text: 'Sounds good!', timestamp: 'Yesterday' },
    ],
  },
];
