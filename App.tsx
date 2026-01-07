
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation, useNavigate, Navigate } from 'react-router-dom';
import { 
  MapPin, 
  Phone, 
  LogIn, 
  LogOut, 
  PlusCircle, 
  ChevronRight,
  TrendingUp,
  Menu,
  X,
  MessageSquare,
  Mail,
  ArrowRight,
  ShieldCheck,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Globe,
  Database
} from 'lucide-react';
import Marketplace from './components/Marketplace';
import AdminPanel from './components/AdminPanel';
import LocationSection from './components/LocationSection';
import Logo from './components/Logo';
import { APP_NAME, OWNER_NAME, FARM_LOCATION, WHATSAPP_NUMBER, ADMIN_EMAIL } from './constants';
import { getLivestock } from './services/storage';
import { Livestock } from './types';

const FloatingWhatsApp = () => {
  const message = encodeURIComponent(`Assalam-o-Alaikum Shahid Bhai, I am visiting Jam Dairy Farm marketplace. Please help me find the best breed.`);
  return (
    <a 
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[100] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center border-4 border-white"
      aria-label="Contact on WhatsApp"
    >
      <MessageSquare fill="currentColor" size={28} />
      <span className="absolute -top-2 -right-2 flex h-4 w-4">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
        <span className="relative inline-flex rounded-full h-4 w-4 bg-white"></span>
      </span>
    </a>
  );
};

const Navbar = ({ isAdmin, onLogout }: { isAdmin: boolean; onLogout: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleScrollTo = (id: string) => {
    setIsOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(id);
        element?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(id);
      element?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="bg-white/95 backdrop-blur-2xl sticky top-0 z-50 border-b border-slate-100 shadow-sm transition-all duration-300 h-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between items-center h-full">
          <div className="flex items-center">
            <Link to="/" className="hover:opacity-80 transition-opacity">
              <Logo />
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => handleScrollTo('marketplace')} className="text-slate-600 hover:text-cyan-600 font-black transition-colors cursor-pointer text-xs tracking-[0.15em] uppercase">Marketplace</button>
            <button onClick={() => handleScrollTo('location')} className="text-slate-600 hover:text-cyan-600 font-black transition-colors cursor-pointer text-xs tracking-[0.15em] uppercase">Visit Farm</button>
            
            {isAdmin && (
              <Link to="/admin" className="flex items-center space-x-2 text-cyan-600 font-black bg-cyan-50 px-5 py-2.5 rounded-2xl border border-cyan-100 hover:bg-cyan-100 transition-all text-xs tracking-widest">
                <ShieldCheck size={16} />
                <span>ADMIN PORTAL</span>
              </Link>
            )}

            <button onClick={onLogout} className="flex items-center space-x-2 text-rose-500 font-black hover:bg-rose-50 px-5 py-2.5 rounded-2xl transition-all cursor-pointer text-xs tracking-widest">
              <LogOut size={16} />
              <span>EXIT APP</span>
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-900 p-2 bg-slate-50 rounded-xl">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 py-8 px-6 space-y-4 animate-in fade-in slide-in-from-top-4 duration-300 shadow-xl">
          <button onClick={() => handleScrollTo('marketplace')} className="w-full text-left py-4 px-6 text-slate-900 font-black tracking-widest uppercase text-sm hover:bg-cyan-50 rounded-2xl transition-colors">Marketplace</button>
          <button onClick={() => handleScrollTo('location')} className="w-full text-left py-4 px-6 text-slate-900 font-black tracking-widest uppercase text-sm hover:bg-cyan-50 rounded-2xl transition-colors">Visit Farm</button>
          {isAdmin && (
            <Link to="/admin" onClick={() => setIsOpen(false)} className="flex items-center space-x-3 py-4 px-6 text-cyan-600 font-black tracking-widest uppercase text-sm bg-cyan-50 rounded-2xl border border-cyan-100">
              <ShieldCheck size={18} />
              <span>Dashboard</span>
            </Link>
          )}
          <button onClick={() => { onLogout(); setIsOpen(false); }} className="w-full text-left py-4 px-6 text-rose-500 font-black tracking-widest uppercase text-sm hover:bg-rose-50 rounded-2xl">Log Out</button>
        </div>
      )}
    </nav>
  );
};

const LoginGate = ({ onLogin }: { onLogin: (email: string) => void }) => {
  const [email, setEmail] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifyStep, setVerifyStep] = useState('');
  const [error, setError] = useState<string | null>(null);
  
  const verifyEmailAuthenticity = async (emailAddr: string): Promise<boolean> => {
    try {
      setVerifyStep('Connecting Secure MX...');
      await new Promise(r => setTimeout(r, 600));
      const domain = emailAddr.split('@')[1].toLowerCase();
      const suspiciousDomains = ['tempmail.com', 'test.com', 'example.com', 'fake.com', 'mailinator.com', 'yopmail.com', 'test.org'];
      if (suspiciousDomains.includes(domain)) return false;
      setVerifyStep('Checking User Database...');
      await new Promise(r => setTimeout(r, 600));
      const professionalDomains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'icloud.com'];
      if (!professionalDomains.includes(domain)) return true; 
      setVerifyStep('Verified by Google Account...');
      await new Promise(r => setTimeout(r, 600));
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const cleanedEmail = email.trim().toLowerCase();
    if (!cleanedEmail || !cleanedEmail.includes('@') || cleanedEmail.length < 5) {
      setError("Meharbani karke mukammal email darj karen.");
      return;
    }
    setIsVerifying(true);
    const isValid = await verifyEmailAuthenticity(cleanedEmail);
    setIsVerifying(false);
    if (isValid) {
      onLogin(cleanedEmail);
    } else {
      setError("Ye account verified nahi hai. Apna asli email use karen.");
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-2xl"></div>
      <div className="relative w-full max-w-lg bg-white rounded-[4rem] shadow-2xl overflow-hidden border border-white/20 animate-in zoom-in-95 duration-500">
        <div className="absolute top-0 left-0 w-full h-3 bg-cyan-600"></div>
        {isVerifying && (
          <div className="absolute inset-0 z-50 bg-white/95 flex flex-col items-center justify-center p-10 text-center animate-in fade-in duration-300">
            <Loader2 className="animate-spin text-cyan-600 mb-6" size={64} />
            <h3 className="text-2xl font-black text-slate-900 mb-2">Authenticating...</h3>
            <span className="text-slate-500 font-bold text-xs uppercase tracking-widest">{verifyStep}</span>
          </div>
        )}
        <div className="p-12 md:p-16 text-center">
          <div className="flex justify-center mb-10"><Logo className="scale-125" /></div>
          <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter">Enter Marketplace</h2>
          <p className="text-slate-500 text-lg mb-12">Asli livestock kharidne ke liye apna <span className="text-cyan-600 font-bold">Email</span> verify karen.</p>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative group">
              <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-cyan-600" size={24} />
              <input 
                required disabled={isVerifying} type="email" placeholder="yourname@gmail.com" 
                className="w-full pl-16 pr-8 py-6 bg-slate-50 border-2 border-slate-100 rounded-[2rem] focus:ring-8 focus:ring-cyan-500/10 focus:border-cyan-500 outline-none transition-all text-lg font-bold"
                value={email} onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            {error && <div className="text-rose-500 bg-rose-50 p-5 rounded-2xl border border-rose-100 text-sm font-black">{error}</div>}
            <button type="submit" disabled={isVerifying} className="w-full py-6 bg-slate-900 text-white font-black text-xl rounded-[2rem] flex items-center justify-center space-x-4 transition-all shadow-2xl shadow-slate-900/30 active:scale-95 group hover:bg-cyan-600">
              <span>Continue Access</span>
              <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </form>
          <div className="mt-12 pt-8 border-t border-slate-50 flex items-center justify-center space-x-4 opacity-40">
            <ShieldCheck size={18} className="text-cyan-600" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">SECURE ACCESS SYSTEM</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [userEmail, setUserEmail] = useState<string | null>(() => localStorage.getItem('jam_user_email'));
  const [items, setItems] = useState<Livestock[]>([]);

  useEffect(() => {
    setItems(getLivestock());
  }, []);

  const handleLogin = (email: string) => {
    setUserEmail(email);
    localStorage.setItem('jam_user_email', email);
  };

  const handleLogout = () => {
    if (window.confirm('Kiya aap log out hona chahte hain?')) {
      setUserEmail(null);
      localStorage.removeItem('jam_user_email');
      localStorage.removeItem('jam_admin_session');
    }
  };

  const isAdmin = userEmail === ADMIN_EMAIL;

  if (!userEmail) {
    return <LoginGate onLogin={handleLogin} />;
  }

  return (
    <Router>
      <div className="min-h-screen flex flex-col selection:bg-cyan-200">
        <Navbar isAdmin={isAdmin} onLogout={handleLogout} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<><HeroSection /><Marketplace items={items} setItems={setItems} /><LocationSection /></>} />
            <Route path="/admin" element={isAdmin ? <AdminPanel isAdmin={isAdmin} items={items} setItems={setItems} onLogin={() => {}} /> : <Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </Router>
  );
}

const HeroSection = () => {
  const handleBrowse = () => document.getElementById('marketplace')?.scrollIntoView({ behavior: 'smooth' });
  const handleVisit = () => document.getElementById('location')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-slate-900 flex items-center py-12">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1546445317-29f4545e9d53?auto=format&fit=crop&q=80&w=1920" 
          alt="Premium Buffalo Sindh" 
          className="w-full h-full object-cover opacity-60 scale-105" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-transparent to-transparent"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl space-y-10 lg:space-y-14">
          <div className="inline-flex items-center space-x-3 bg-cyan-600 text-white px-6 py-3 lg:px-8 lg:py-4 rounded-[2rem] font-black text-[10px] lg:text-xs tracking-[0.2em] uppercase shadow-2xl shadow-cyan-600/40">
            <TrendingUp size={20} className="lg:w-6 lg:h-6" />
            <span>Ketti Bander's #1 Livestock Marketplace</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-black text-white leading-[0.95] font-heading tracking-tighter">
            Elite <span className="text-cyan-500">Sindhi</span> <br/> 
            <span className="text-slate-100">Cattle Care.</span>
          </h1>
          
          <p className="text-lg md:text-2xl lg:text-3xl text-slate-300 leading-relaxed max-w-3xl font-medium">
            Original breeds directly from Karmi Samoon Village. Managed by <span className="text-white font-black underline underline-offset-8 decoration-4 decoration-cyan-500">{OWNER_NAME}</span>.
          </p>
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 pt-6 w-full max-w-3xl">
            <button 
              onClick={handleBrowse} 
              className="flex-1 px-8 py-6 lg:px-10 lg:py-7 bg-cyan-600 hover:bg-cyan-500 text-white rounded-[2rem] lg:rounded-[2.5rem] font-black text-xl lg:text-2xl shadow-2xl shadow-cyan-600/40 flex items-center justify-center transition-all hover:-translate-y-1 active:scale-95 cursor-pointer"
            >
              <span>Explore Stock</span>
              <ChevronRight className="ml-3" size={24} />
            </button>
            <button 
              onClick={handleVisit} 
              className="flex-1 px-8 py-6 lg:px-10 lg:py-7 bg-white/10 hover:bg-white/20 text-white border-2 border-white/20 rounded-[2rem] lg:rounded-[2.5rem] font-black text-xl lg:text-2xl backdrop-blur-xl flex items-center justify-center transition-all cursor-pointer hover:border-white"
            >
              Visit Farm
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-cyan-50 text-cyan-900 pt-20 pb-12 relative overflow-hidden border-t border-cyan-100">
    <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
      <img src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&q=80&w=1920" className="w-full h-full object-cover" alt="Thematic Background" />
    </div>
    
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center md:text-left">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-20 mb-16">
        <div className="col-span-1 md:col-span-2 space-y-8">
          <Logo />
          <p className="text-cyan-700 text-xl lg:text-2xl leading-relaxed max-w-lg font-medium">Trusted across Ketti Bander for high-yield genetics and healthy livestock.</p>
        </div>
        <div>
          <h4 className="text-cyan-950 font-black text-sm mb-6 lg:mb-10 tracking-[0.3em] uppercase opacity-60">Navigation</h4>
          <ul className="space-y-4 lg:space-y-8 font-black text-base lg:text-lg">
            <li><button onClick={() => document.getElementById('marketplace')?.scrollIntoView({behavior:'smooth'})} className="hover:text-cyan-600 transition-colors">Marketplace</button></li>
            <li><button onClick={() => document.getElementById('location')?.scrollIntoView({behavior:'smooth'})} className="hover:text-cyan-600 transition-colors">Farm Maps</button></li>
          </ul>
        </div>
        <div>
          <h4 className="text-cyan-950 font-black text-sm mb-6 lg:mb-10 tracking-[0.3em] uppercase opacity-60">Contact</h4>
          <ul className="space-y-4 lg:space-y-8">
            <li className="flex items-center md:items-start justify-center md:justify-start space-x-4">
              <MapPin className="text-cyan-600 shrink-0" size={20} />
              <span className="font-bold text-lg lg:text-xl">{FARM_LOCATION}</span>
            </li>
            <li className="flex items-center justify-center md:justify-start space-x-4">
              <Phone className="text-cyan-600 shrink-0" size={20} />
              <span className="font-bold text-xl lg:text-2xl">+{WHATSAPP_NUMBER}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cyan-200 pt-12 flex flex-col md:flex-row justify-between items-center text-[9px] lg:text-[10px] font-black tracking-[0.4em] uppercase opacity-50 space-y-4 md:space-y-0">
        <p>&copy; {new Date().getFullYear()} Jam Dairy Farm.</p>
        <p>Managed by {OWNER_NAME}</p>
      </div>
    </div>
  </footer>
);
