import React, { useState } from 'react';
import { AppView } from '../types';
import Button from './Button';
import { generateWelcomeMessage } from '../services/geminiService';
import { LogOut, User, LayoutDashboard, Settings, Loader2 } from 'lucide-react';

interface DashboardProps {
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [welcomeMsg, setWelcomeMsg] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleGenerateWelcome = async () => {
    setLoading(true);
    const msg = await generateWelcomeMessage("Usuario");
    setWelcomeMsg(msg);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col">
        <div className="p-6 border-b border-slate-100">
             <span className="text-xl font-bold text-slate-900 tracking-tight">Impulsa<span className="text-brand-600">+</span></span>
        </div>
        <nav className="flex-1 p-4 space-y-1">
            <button className="w-full flex items-center gap-3 px-4 py-3 text-brand-600 bg-brand-50 rounded-lg font-medium">
                <LayoutDashboard className="w-5 h-5" /> Dashboard
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-lg font-medium transition-colors">
                <User className="w-5 h-5" /> Perfil
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-lg font-medium transition-colors">
                <Settings className="w-5 h-5" /> Configuración
            </button>
        </nav>
        <div className="p-4 border-t border-slate-100">
            <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors">
                <LogOut className="w-5 h-5" /> Cerrar Sesión
            </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
                <Button variant="outline" className="md:hidden" onClick={onLogout}>Salir</Button>
            </div>

            {/* AI Welcome Card */}
            <div className="bg-gradient-to-r from-brand-600 to-indigo-700 rounded-2xl p-8 text-white shadow-xl mb-8 relative overflow-hidden">
                <div className="relative z-10">
                    <h2 className="text-3xl font-bold mb-4">¡Hola, Usuario!</h2>
                    <p className="text-brand-100 mb-6 max-w-xl">
                        {welcomeMsg || "Estamos listos para hacer de hoy un día productivo. Haz clic abajo para recibir un mensaje motivacional de nuestra IA."}
                    </p>
                    <Button variant="secondary" onClick={handleGenerateWelcome} disabled={loading}>
                        {loading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin"/> Generando...</> : "Motívame con IA"}
                    </Button>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
            </div>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
                {[
                    { label: "Tareas Pendientes", val: "12", color: "bg-blue-500" },
                    { label: "Proyectos Activos", val: "4", color: "bg-purple-500" },
                    { label: "Eficiencia", val: "94%", color: "bg-green-500" }
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <div className={`w-3 h-3 rounded-full ${stat.color} mb-4`}></div>
                        <p className="text-slate-500 text-sm">{stat.label}</p>
                        <p className="text-3xl font-bold text-slate-900">{stat.val}</p>
                    </div>
                ))}
            </div>

            {/* Empty State / Placeholder */}
            <div className="bg-white rounded-xl border-2 border-dashed border-slate-200 p-12 text-center">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <LayoutDashboard className="w-8 h-8 text-slate-300" />
                </div>
                <h3 className="text-lg font-medium text-slate-900">No hay actividad reciente</h3>
                <p className="text-slate-500 mb-4">Comienza creando un nuevo proyecto para ver estadísticas.</p>
                <Button variant="outline">Crear Proyecto</Button>
            </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;