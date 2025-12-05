import React, { useContext } from 'react';
import { Home, BookOpen, FileText, Bot, File, Settings, Eye, EyeOff } from 'lucide-react';
import { View } from '../App';
import { TransparencyContext } from '../context/TransparencyContext';

interface SidebarProps {
  view: View;
  setView: (view: View, initialTab?: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ view, setView }) => {
  const { mode, toggleMode } = useContext(TransparencyContext);
  const menuItems = [
    { name: 'Home', view: 'home', icon: <Home /> },
    { name: 'Identity & Status', view: 'status', icon: <FileText /> },
    { name: 'Letter Generator', view: 'letter-generator', icon: <File /> },
    { name: 'Interactive Scripts', view: 'interactive', icon: <Bot /> },
    { name: 'Notepad', view: 'notepad', icon: <File /> },
    { name: 'Discharge & Routing', view: 'discharge', icon: <Settings /> },
    { name: 'Legal Resources', view: 'legal-resources', icon: <BookOpen /> },
  ];

  return (
    <div className="w-64 bg-gray-800 text-white p-4 flex flex-col justify-between">
      <div>
        <h1 className="text-2xl font-bold mb-4">OmniVeroBrix</h1>
        <nav>
          <ul>
            {menuItems.map((item) => (
              <li key={item.view}>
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
      </div>
      <div>
        <button
          onClick={toggleMode}
          className="flex items-center p-2 rounded-lg hover:bg-gray-700 w-full"
        >
          {mode === 'sovereign' ? <EyeOff /> : <Eye />}
          <span className="ml-2">
            {mode === 'sovereign' ? 'Sovereign Mode' : 'Mainstream Mode'}
          </span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
