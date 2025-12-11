import React, { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import Dashboard from './components/Dashboard';
import { AppView } from './types';
import Button from './components/Button';
import { ArrowLeft } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.WELCOME);

  // Simplified Login View (Mock)
  if (currentView === AppView.LOGIN) {
    return (
      <div className="min-h-screen bg-white flex flex-col justify-center py-12 sm:px-6 lg:px-8">
         <div className="absolute top-8 left-8">
            <button onClick={() => setCurrentView(AppView.WELCOME)} className="flex items-center text-slate-500 hover:text-brand-600 transition-colors">
                <ArrowLeft className="w-5 h-5 mr-1" /> Volver
            </button>
         </div>
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
            <div className="mx-auto w-12 h-12 bg-brand-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">+</span>
            </div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900">Inicia sesión en Impulsa+</h2>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-slate-100">
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setCurrentView(AppView.DASHBOARD); }}>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email</label>
                <div className="mt-1">
                  <input id="email" name="email" type="email" autoComplete="email" required className="appearance-none block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-brand-500 focus:border-brand-500 sm:text-sm" placeholder="tu@email.com" />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-700">Contraseña</label>
                <div className="mt-1">
                  <input id="password" name="password" type="password" autoComplete="current-password" required className="appearance-none block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-brand-500 focus:border-brand-500 sm:text-sm" placeholder="••••••••" />
                </div>
              </div>

              <div>
                <Button type="submit" fullWidth variant="primary">Entrar</Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === AppView.DASHBOARD) {
    return <Dashboard onLogout={() => setCurrentView(AppView.WELCOME)} />;
  }

  return <WelcomeScreen onNavigate={setCurrentView} />;
};

export default App;