
export type Feature = 'chatbot' | 'story' | 'image';

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}
