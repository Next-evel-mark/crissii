import { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import LinkGenerated from './components/LinkGenerated';
import MessageDisplay from './components/MessageDisplay';

type View = 'landing' | 'link-generated' | 'message-display';

function App() {
  const [view, setView] = useState<View>('landing');
  const [generatedCode, setGeneratedCode] = useState<string>('');

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const messageCode = urlParams.get('message');

    if (messageCode) {
      setGeneratedCode(messageCode);
      setView('message-display');
    }
  }, []);

  const handleMessageCreated = (code: string) => {
    setGeneratedCode(code);
    setView('link-generated');
  };

  const handleCreateNew = () => {
    window.history.pushState({}, '', '/');
    setGeneratedCode('');
    setView('landing');
  };

  if (view === 'landing') {
    return <LandingPage onMessageCreated={handleMessageCreated} />;
  }

  if (view === 'link-generated') {
    return <LinkGenerated code={generatedCode} onCreateNew={handleCreateNew} />;
  }

  if (view === 'message-display') {
    return <MessageDisplay code={generatedCode} onCreateNew={handleCreateNew} />;
  }

  return null;
}

export default App;
