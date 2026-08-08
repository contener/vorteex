'use client';
import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

// Define the shape of a single message
export interface Message {
  read?: boolean;
  boutiqueId: string;
  name: string;
  email: string;
  subject: string;
  body: string;
  // optional timestamp for future use
  timestamp?: string;
}

interface MessageContextType {
  messages: Message[];
  addMessage: (msg: Message) => void;
  getUnreadCount: (boutiqueId: string) => number;
}

const MessageContext = createContext<MessageContextType | undefined>(undefined);

export const MessageProvider = ({ children }: { children: ReactNode }) => {
  const [messages, setMessages] = useState<Message[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('messages');
    if (stored) {
      try {
        setMessages(JSON.parse(stored));
      } catch (e) {
        setMessages([]);
      }
    }
  }, []);

  // Persist on change
  useEffect(() => {
    localStorage.setItem('messages', JSON.stringify(messages));
  }, [messages]);

  const addMessage = (msg: Message) => {
    const newMsg = { ...msg, read: false, timestamp: new Date().toISOString() };
    setMessages(prev => [...prev, newMsg]);
    setMessages(prev => [...prev, { ...msg, timestamp: new Date().toISOString() }]);
  };

  const getUnreadCount = (boutiqueId: string) => {
    // All messages are considered unread for now
    return messages.filter(m => m.boutiqueId === boutiqueId).length;
  };

  return (
    <MessageContext.Provider value={{ messages, addMessage, getUnreadCount }}>
      {children}
    </MessageContext.Provider>
  );
};

export const useMessage = () => {
  const ctx = useContext(MessageContext);
  if (!ctx) {
    throw new Error('useMessage must be used within a MessageProvider');
  }
  return ctx;
};
