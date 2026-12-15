import { useCallback, useState } from 'react';
import { AskQuestionContext } from './askQuestionHook.jsx';

export function AskQuestionProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [source, setSource] = useState('contacts');
  const [subjectHint, setSubjectHint] = useState('');

  const openAskQuestion = useCallback((nextSource = 'contacts', hint = '') => {
    setSource(nextSource);
    setSubjectHint(hint);
    setIsOpen(true);
  }, []);

  const closeAskQuestion = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <AskQuestionContext.Provider
      value={{
        isOpen,
        source,
        subjectHint,
        openAskQuestion,
        closeAskQuestion,
      }}
    >
      {children}
    </AskQuestionContext.Provider>
  );
}
