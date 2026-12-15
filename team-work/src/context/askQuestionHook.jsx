import { createContext, useContext } from 'react';

export const AskQuestionContext = createContext(null);

export function useAskQuestion() {
  const ctx = useContext(AskQuestionContext);
  if (!ctx) {
    throw new Error('useAskQuestion must be used inside AskQuestionProvider');
  }
  return ctx;
}
