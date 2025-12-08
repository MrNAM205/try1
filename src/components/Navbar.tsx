import React, { useContext } from 'react';
import { LayoutDashboard, User, DollarSign, Shield, Library, Package, Lightbulb, FileScan, BarChart, ScanSearch, BookOpen } from 'lucide-react';
import { View } from '../App';
import { TransparencyContext } from '../context/TransparencyContext';

interface NavbarProps {
  view: View;
  setView: (view: View) => void;
}

const Navbar: React.FC<NavbarProps> = ({ view, setView }) => {
  const { mode, toggleMode } = useContext(TransparencyContext);

  const menuItems = [
    { name: 'Dashboard', view: 'dashboard', icon: <LayoutDashboard /> },
    { name: 'Identity', view: 'identity', icon: <User /> },
    { name: 'Financial', view: 'financial', icon: <DollarSign /> },
    { name: 'Remedy', view: 'remedy', icon: <Shield /> },
    { name: 'Library', view: 'library', icon: <Library /> },
    { name: 'Clause Generator', view: 'clause-generator', icon: <Lightbulb /> },
    { name: 'Document Parser', view: 'document-parser', icon: <FileScan /> },
    { name: 'Scanner', view: 'scanner', icon: <ScanSearch /> },
    { name: 'Analytics', view: 'analytics', icon: <BarChart /> },
    { name: 'Sovereign Archive', view: 'archive', icon: <BookOpen /> },
    { name: 'Vault', view: 'vault', icon: <Package /> },
  ];

  return (
    <div className="h-full p-4 flex flex-col justify-between bg-gray-900 text-white">
      <nav>
        <ul>
          {menuItems.map((item) => (
            <li key={item.view} className="mb-2">
              <a
                href="#"
                onClick={() => setView(item.view as View)}
                className={`flex items-center p-2 rounded-lg hover:bg-gray-700 ${
                  view === item.view ? 'bg-gray-700' : ''
                }`}
              >
                {item.icon}
                <span className="ml-2">{item.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div>
        <button
          onClick={toggleMode}
          className="flex items-center p-2 rounded-lg hover:bg-gray-700 w-full"
        >
          <span className="ml-2">
            {mode === 'sovereign' ? 'Sovereign' : 'Mainstream'} View
          </span>
        </button>
      </div>
    </div>
  );
};

export default Navbar;
