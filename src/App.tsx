import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { NotepadProvider } from './context/NotepadContext';
import { TransparencyProvider } from './context/TransparencyContext';
import Navbar from './components/Navbar';

import DashboardView from './views/DashboardView';
import IdentityView from './views/IdentityView';
import FinancialView from './views/FinancialView';
import RemedyView from './views/RemedyView';
import LegalResourcesView from './views/LegalResourcesView';
import VaultView from './views/VaultView';
import ClauseGeneratorView from './views/ClauseGeneratorView';
import DocumentParserView from './views/DocumentParserView';
import AnalyticsView from './views/AnalyticsView';
import ScannerView from './views/ScannerView';
import ArchiveView from './views/ArchiveView';

import './CockpitLayout.css';

export type View = 'dashboard' | 'identity' | 'financial' | 'remedy' | 'library' | 'vault' | 'clause-generator' | 'document-parser' | 'analytics' | 'scanner' | 'archive';

function App() {
  const [view, setView] = useState<View>('dashboard');

  const handleSetView = (view: View) => {
    setView(view);
  }

  const renderView = () => {
    switch (view) {
      case 'dashboard':
        return <DashboardView />;
      case 'identity':
        return <IdentityView />;
      case 'financial':
        return <FinancialView />;
      case 'remedy':
        return <RemedyView />;
      case 'library':
        return <LegalResourcesView />;
      case 'vault':
        return <VaultView />;
      case 'clause-generator':
        return <ClauseGeneratorView />;
      case 'document-parser':
        return <DocumentParserView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'scanner':
        return <ScannerView />;
      case 'archive':
        return <ArchiveView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <AppProvider>
      <NotepadProvider>
        <TransparencyProvider>
            <div className="cockpit">
              <header className="cockpit-header">
                <h1 className="cockpit-title">OmniVeroBrix Restoration Cockpit</h1>
                {/* Charter toggles can go here */}
              </header>
              <div className="cockpit-main">
                <div className="cockpit-sidebar">
                  <Navbar view={view} setView={handleSetView} />
                </div>
                <div className="cockpit-content">
                  <main className="cockpit-drafting-panel">
                    {renderView()}
                  </main>
                  <footer className="cockpit-provenance-footer">
                    <p>Provenance Anchors: [Timestamp] [Hash Verification]</p>
                  </footer>
                </div>
              </div>
            </div>
        </TransparencyProvider>
      </NotepadProvider>
    </AppProvider>
  );
}

export default App;
