import React from 'react';
import { Orb } from './Orb';
import { MessageSquare, FileText, PenTool, Grid, ArrowRight, Lightbulb, BarChart2, Calendar, Mic } from 'lucide-react';

export const Dashboard: React.FC = () => {
  return (
    <div className="flex flex-col h-screen p-4 md:p-8 overflow-y-auto pb-24">
      
      {/* Header con Orbe */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <div className="inline-block px-3 py-1 mb-2 text-xs font-semibold bg-system-purple/20 text-system-purple rounded-full border border-system-purple/30">
            HOY
          </div>
          <h1 className="text-3xl font-bold text-white mb-1">3 tareas</h1>
          <p className="text-system-muted">por completar</p>
        </div>
        <div className="hidden md:block">
          <Orb />
        </div>
      </div>

      {/* Proyecto Actual */}
      <div className="glass rounded-2xl p-5 mb-6 relative overflow-hidden group cursor-pointer glass-button">
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="text-xs text-system-purple font-semibold mb-1">PROYECTO ACTUAL</p>
            <h2 className="text-xl font-bold text-white">Plan de marketing Q4</h2>
          </div>
          <ArrowRight className="text-system-muted group-hover:text-white transition-colors" />
        </div>
        
        {/* Barra de progreso */}
        <div className="w-full bg-white/10 rounded-full h-2 mb-4">
          <div className="bg-gradient-to-r from-system-purple to-system-blue h-2 rounded-full w-2/5"></div>
        </div>
        
        <div className="flex justify-between text-xs text-system-muted">
          <span className="flex items-center gap-1"><Calendar size={12} /> 31 oct 2025</span>
          <span>2/5</span>
        </div>
      </div>

      {/* Acciones Rápidas */}
      <div className="grid grid-cols-4 gap-3 mb-8">
        {[
          { icon: MessageSquare, label: "Chatear", sub: "con IA" },
          { icon: FileText, label: "Resumir", sub: "documentos" },
          { icon: PenTool, label: "Crear", sub: "contenido" },
          { icon: Grid, label: "Más", sub: "herramientas" },
        ].map((item, i) => (
          <button key={i} className="glass rounded-2xl p-3 flex flex-col items-center justify-center gap-2 glass-button aspect-square">
            <div className="p-2 bg-system-purple/10 rounded-xl text-system-purple">
              <item.icon size={20} />
            </div>
            <div className="text-center">
              <span className="block text-xs font-medium text-white">{item.label}</span>
              <span className="block text-[10px] text-system-muted">{item.sub}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Sugerencias */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-white">Sugerencias para ti</h3>
        <button className="text-xs text-system-purple">Ver todas</button>
      </div>

      <div className="space-y-3">
        {[
          { icon: FileText, title: "Borrador de email", desc: "Redacta un correo para el equipo de ventas sobre el lanzamiento del Q4.", color: "text-blue-400" },
          { icon: BarChart2, title: "Análisis de competencia", desc: "Compara las estrategias de 3 competidores y dame un resumen ejecutivo.", color: "text-purple-400" },
          { icon: Lightbulb, title: "Ideas de contenido", desc: "Genera 5 ideas de posts para LinkedIn sobre productividad y IA.", color: "text-yellow-400" },
        ].map((item, i) => (
          <div key={i} className="glass rounded-xl p-4 flex items-start gap-4 glass-button cursor-pointer group">
            <div className={`p-2 rounded-lg bg-white/5 ${item.color}`}>
              <item.icon size={20} />
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-sm text-white mb-1">{item.title}</h4>
              <p className="text-xs text-system-muted leading-relaxed">{item.desc}</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-system-purple/20 transition-colors">
                <ArrowRight size={14} className="text-system-muted group-hover:text-white" />
            </div>
          </div>
        ))}
      </div>

      {/* Barra de Input Flotante */}
      <div className="fixed bottom-20 left-4 right-4 md:left-64 md:right-8">
        <div className="glass rounded-full p-2 flex items-center gap-3 pr-2 pl-4">
          <span className="text-system-purple animate-pulse">✦</span>
          <input 
            type="text" 
            placeholder="¿En qué puedo ayudarte hoy?" 
            className="flex-1 bg-transparent border-none outline-none text-sm text-white placeholder-system-muted"
          />
          <button className="w-10 h-10 rounded-full bg-system-purple hover:bg-system-purple/80 flex items-center justify-center text-white transition-colors">
            <Mic size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
