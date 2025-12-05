import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { NotepadProvider } from './context/NotepadContext';
import { TransparencyProvider } from './context/TransparencyContext';
import HomeView from './views/HomeView';
import StatusView from './views/StatusView';
import LetterGeneratorView from './views/LetterGeneratorView';
import InteractiveView from './views/InteractiveView';
import NotepadView from './views/NotepadView';
import DischargeView from './views/DischargeView';
import LegalResourcesView from './views/LegalResourcesView';
import Sidebar from './components/Sidebar';

export type View = 'home' | 'status' | 'letter-generator' | 'interactive' | 'notepad' | 'discharge' | 'legal-resources';

function App() {
  const [view, setView] = useState<View>('home');
  const [initialTab, setInitialTab] = useState<string | undefined>(undefined);

  const handleSetView = (view: View, initialTab?: string) => {
    setView(view);
    setInitialTab(initialTab);
  }

  const renderView = () => {
    switch (view) {
      case 'home':
        return <HomeView />;
      case 'status':
        return <StatusView setView={handleSetView} initialTab={initialTab} />;
      case 'letter-generator':
        return <LetterGeneratorView />;
      case 'interactive':
        return <InteractiveView setView={handleSetView} />;
      case 'notepad':
        return <NotepadView />;
      case 'discharge':
        return <DischargeView />;
      case 'legal-resources':
        return <LegalResourcesView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <AppProvider>
      <NotepadProvider>
        <TransparencyProvider>
          <div className="flex h-screen bg-gray-100">
            <Sidebar view={view} setView={handleSetView} />
            <main className="flex-1 p-4 overflow-y-auto">
              {renderView()}
            </main>
          </div>
        </TransparencyProvider>
      </NotepadProvider>
    </AppProvider>
  );
}

export default App;
