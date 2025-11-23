
export type Sender = 'user' | 'bot';

export interface Message {
  id: number;
  text: string;
  sender: Sender;
}

// This mirrors the structure required by the Gemini API for chat history
export interface GeminiContent {
    role: 'user' | 'model';
    parts: { text: string }[];
}
