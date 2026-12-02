import React, { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { MessageSquare, Folder, LayoutGrid } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="min-h-screen bg-system-dark text-system-text flex flex-col relative selection:bg-system-purple selection:text-white">
      
      {/* Contenido Principal */}
      <main className="flex-1 overflow-y-auto">
        {activeTab === 'home' && <Dashboard />}
        {activeTab === 'chat' && <div className="p-8 text-center text-system-muted mt-20">Módulo de Chat en construcción (Fase 1)</div>}
        {activeTab === 'projects' && <div className="p-8 text-center text-system-muted mt-20">Módulo de Proyectos en construcción (Fase 4)</div>}
        {activeTab === 'tools' && <div className="p-8 text-center text-system-muted mt-20">Módulo de Herramientas en construcción (Fase 5)</div>}
      </main>

      {/* Barra de Navegación Inferior (Estilo App Móvil/PWA) */}
      <nav className="fixed bottom-0 w-full glass border-t border-white/5 pb-safe pt-2 px-6 flex justify-between items-center z-50">
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-1 p-2 w-16 transition-colors ${activeTab === 'home' ? 'text-system-purple' : 'text-system-muted hover:text-white'}`}
        >
          <LayoutGrid size={20} />
          <span className="text-[10px] font-medium">Inicio</span>
        </button>

        <button 
          onClick={() => setActiveTab('chat')}
          className={`flex flex-col items-center gap-1 p-2 w-16 transition-colors ${activeTab === 'chat' ? 'text-system-purple' : 'text-system-muted hover:text-white'}`}
        >
          <MessageSquare size={20} />
          <span className="text-[10px] font-medium">Chat</span>
        </button>

        <button 
          onClick={() => setActiveTab('projects')}
          className={`flex flex-col items-center gap-1 p-2 w-16 transition-colors ${activeTab === 'projects' ? 'text-system-purple' : 'text-system-muted hover:text-white'}`}
        >
          <Folder size={20} />
          <span className="text-[10px] font-medium">Proyectos</span>
        </button>

        <button 
          onClick={() => setActiveTab('tools')}
          className={`flex flex-col items-center gap-1 p-2 w-16 transition-colors ${activeTab === 'tools' ? 'text-system-purple' : 'text-system-muted hover:text-white'}`}
        >
          <LayoutGrid size={20} />
          <span className="text-[10px] font-medium">Herramientas</span>
        </button>
      </nav>
    </div>
  );
}

export default App;
