"use client";

import { MessageProvider } from '@/context/MessageContext';
import { ReactNode } from 'react';

export const MessageWrapper = ({ children }: { children: ReactNode }) => {
  return <MessageProvider>{children}</MessageProvider>;
};
