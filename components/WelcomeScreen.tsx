import React, { useState, useEffect } from 'react';
import { AppView } from '../types';
import Button from './Button';
import { 
  Rocket, 
  Zap, 
  TrendingUp, 
  ShieldCheck, 
  Menu, 
  X, 
  ChevronRight,
  ArrowRight,
  Star
} from 'lucide-react';

interface WelcomeScreenProps {
  onNavigate: (view: AppView) => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle scroll for sticky navbar effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: <Zap className="w-6 h-6 text-brand-600" />,
      title: "Productividad Instantánea",
      desc: "Herramientas diseñadas para eliminar la fricción y potenciar tu flujo de trabajo diario."
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-brand-600" />,
      title: "Análisis de Crecimiento",
      desc: "Visualiza tu progreso con gráficos detallados impulsados por nuestra IA."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-brand-600" />,
      title: "Seguridad Primero",
      desc: "Tus datos están encriptados y seguros. Tu privacidad es nuestra prioridad absoluta."
    }
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center transform rotate-3">
                <Rocket className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900 tracking-tight">Impulsa<span className="text-brand-600">+</span></span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-slate-600 hover:text-brand-600 font-medium transition-colors">Características</a>
              <a href="#testimonials" className="text-slate-600 hover:text-brand-600 font-medium transition-colors">Testimonios</a>
              <a href="#pricing" className="text-slate-600 hover:text-brand-600 font-medium transition-colors">Planes</a>
              <div className="flex items-center gap-3 ml-4">
                <Button variant="ghost" size="sm" onClick={() => onNavigate(AppView.LOGIN)}>Iniciar Sesión</Button>
                <Button variant="primary" size="sm" onClick={() => onNavigate(AppView.LOGIN)}>Regístrate Gratis</Button>
              </div>
            </div>

            {/* Mobile Toggle */}
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-700 focus:outline-none">
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-slate-100 py-4 px-4 flex flex-col space-y-4">
            <a href="#features" className="text-slate-600 font-medium py-2" onClick={() => setMobileMenuOpen(false)}>Características</a>
            <a href="#testimonials" className="text-slate-600 font-medium py-2" onClick={() => setMobileMenuOpen(false)}>Testimonios</a>
            <hr className="border-slate-100" />
            <Button variant="ghost" fullWidth onClick={() => onNavigate(AppView.LOGIN)}>Iniciar Sesión</Button>
            <Button variant="primary" fullWidth onClick={() => onNavigate(AppView.LOGIN)}>Comenzar Ahora</Button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-brand-100/50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] bg-accent-100/40 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-100 text-brand-700 text-sm font-semibold mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
                </span>
                Versión 2.0 ya disponible con IA Gemini
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
                Impulsa tu futuro <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-accent-500">
                   sin límites.
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Gestiona tus proyectos, optimiza tu tiempo y alcanza tus metas con la plataforma integral diseñada para visionarios como tú.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button variant="primary" size="lg" className="group" onClick={() => onNavigate(AppView.LOGIN)}>
                  Empezar Gratis
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" size="lg" onClick={() => window.open('https://github.com', '_blank')}>
                  Ver Demo
                </Button>
              </div>

              <div className="mt-10 flex items-center justify-center lg:justify-start gap-4 text-sm text-slate-500">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map(i => (
                    <img key={i} src={`https://picsum.photos/40/40?random=${i}`} alt="User" className="w-8 h-8 rounded-full border-2 border-white" />
                  ))}
                </div>
                <p>Más de <span className="font-bold text-slate-900">10,000+</span> usuarios confían en nosotros.</p>
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative lg:block">
              <div className="relative rounded-2xl bg-slate-900 shadow-2xl p-2 border border-slate-800 transform rotate-1 hover:rotate-0 transition-transform duration-500 ease-out">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand-500/10 to-transparent pointer-events-none rounded-2xl"></div>
                {/* Mockup UI */}
                <div className="bg-slate-800 rounded-xl overflow-hidden aspect-[4/3] relative">
                    <div className="flex items-center gap-2 px-4 py-3 bg-slate-900/50 border-b border-slate-700">
                        <div className="flex gap-1.5">
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        </div>
                    </div>
                    <div className="p-6">
                        <div className="flex gap-4 mb-6">
                            <div className="w-1/3 h-24 bg-slate-700/50 rounded-lg animate-pulse"></div>
                            <div className="w-1/3 h-24 bg-slate-700/50 rounded-lg animate-pulse delay-75"></div>
                            <div className="w-1/3 h-24 bg-slate-700/50 rounded-lg animate-pulse delay-150"></div>
                        </div>
                        <div className="space-y-3">
                            <div className="h-4 bg-slate-700/30 rounded w-3/4"></div>
                            <div className="h-4 bg-slate-700/30 rounded w-full"></div>
                            <div className="h-4 bg-slate-700/30 rounded w-5/6"></div>
                        </div>
                        {/* Overlay floating card */}
                        <div className="absolute bottom-6 right-6 bg-white rounded-lg p-4 shadow-xl max-w-xs animate-bounce" style={{ animationDuration: '3s' }}>
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-1.5 bg-green-100 text-green-600 rounded-md">
                                    <TrendingUp className="w-4 h-4" />
                                </div>
                                <span className="font-semibold text-slate-900 text-sm">Rendimiento +125%</span>
                            </div>
                            <p className="text-xs text-slate-500">Tu productividad ha superado el promedio mensual.</p>
                        </div>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section id="features" className="py-20 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Todo lo que necesitas para triunfar</h2>
            <p className="text-lg text-slate-600">Impulsa+ combina gestión de tareas, análisis de datos y colaboración en tiempo real.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                <div className="mt-6">
                    <button className="text-brand-600 font-medium text-sm flex items-center hover:text-brand-700">
                        Saber más <ChevronRight className="w-4 h-4 ml-1" />
                    </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Trust */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-6">Amado por equipos innovadores</h2>
                    <p className="text-slate-600 text-lg mb-8">
                        "Impulsa+ transformó completamente la forma en que gestionamos nuestros sprints. La interfaz es intuitiva y las capacidades de IA nos ahorran horas cada semana."
                    </p>
                    <div className="flex items-center gap-4">
                        <img src="https://picsum.photos/64/64?random=99" alt="CEO" className="w-16 h-16 rounded-full object-cover" />
                        <div>
                            <p className="font-bold text-slate-900">Elena Rodríguez</p>
                            <p className="text-slate-500 text-sm">CEO, TechNova Inc.</p>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 p-6 rounded-xl text-center">
                        <h4 className="text-4xl font-bold text-brand-600 mb-2">98%</h4>
                        <p className="text-slate-600 text-sm">Satisfacción del cliente</p>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-xl text-center">
                        <h4 className="text-4xl font-bold text-brand-600 mb-2">24/7</h4>
                        <p className="text-slate-600 text-sm">Soporte Premium</p>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-xl text-center">
                        <h4 className="text-4xl font-bold text-brand-600 mb-2">1M+</h4>
                        <p className="text-slate-600 text-sm">Tareas completadas</p>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-xl text-center">
                        <h4 className="text-4xl font-bold text-brand-600 mb-2">#1</h4>
                        <p className="text-slate-600 text-sm">App de Productividad</p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* CTA Footer */}
      <footer className="bg-slate-900 text-white py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-6">¿Listo para impulsar tu éxito?</h2>
            <p className="text-slate-400 mb-8 max-w-xl mx-auto">Únete hoy y obtén 14 días de prueba gratuita. Sin tarjeta de crédito requerida.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Button variant="primary" size="lg" onClick={() => onNavigate(AppView.LOGIN)}>Crear Cuenta Gratis</Button>
            </div>
            
            <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
                <div className="mb-4 md:mb-0">
                    &copy; {new Date().getFullYear()} Impulsa+. Todos los derechos reservados.
                </div>
                <div className="flex space-x-6">
                    <a href="#" className="hover:text-white transition-colors">Privacidad</a>
                    <a href="#" className="hover:text-white transition-colors">Términos</a>
                    <a href="#" className="hover:text-white transition-colors">Contacto</a>
                </div>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default WelcomeScreen;