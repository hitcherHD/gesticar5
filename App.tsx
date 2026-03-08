
import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Menu, Bell, Settings, UserCircle, LogOut, Lock, Mail, AlertCircle, ShieldCheck, Crown } from 'lucide-react';
import { translations } from './translations';
import { User } from './types';
import { api } from './services/api';

// Pages
import Dashboard from './pages/Dashboard';
import Vehicles from './pages/Vehicles';
import Clients from './pages/Clients';
import Blacklist from './pages/Blacklist';
import Reservations from './pages/Reservations';
import Contracts from './pages/Contracts';
import Unpaid from './pages/Unpaid';
import Invoices from './pages/Invoices';
import Charges from './pages/Charges';
import Accounting from './pages/Accounting';
import Maintenance from './pages/Maintenance';
import UsersPage from './pages/Users';
import SettingsPage from './pages/Settings';
import ProfilePage from './pages/Profile';
import AlertsPage from './pages/Alerts';
import SupportPage from './pages/Support';

// Liste des utilisateurs autorisés par défaut
const DEFAULT_USERS: User[] = [
  { id: '0', name: 'Hicham ElBa', email: 'ahmed.b@gesticar.ma', password: 'Admin@91Kali', role: 'Administrateur générale', lastActivity: 'En ligne', status: 'En ligne' },
  { id: 'admin', name: 'Administrateur', email: 'Benabek.F@gmail.com', password: 'administrateur', role: 'Administrateur générale', lastActivity: 'En ligne', status: 'En ligne' },
  { id: '1', name: 'Ahmed Bennani', email: 'ahmed.staff@gesticar.ma', password: 'administrateur', role: 'Administrateur', lastActivity: 'Il y a 2 min', status: 'En ligne' },
  { id: '2', name: 'Karima Jalal', email: 'k.jalal@gesticar.ma', password: 'manager', role: 'Gérant', lastActivity: 'Hier, 18:30', status: 'Hors ligne' },
  { id: '3', name: 'Samir El Amine', email: 's.amine@gesticar.ma', password: 'user', role: 'Employé', lastActivity: 'Aujourd\'hui, 11:15', status: 'En ligne' },
];

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  
  const [theme, setTheme] = useState(() => localStorage.getItem('gesticar_theme') || 'light');
  const [language, setLanguage] = useState(() => localStorage.getItem('gesticar_lang') || 'fr');

  const location = useLocation();
  const t = translations[language] || translations['fr'];

  // Firebase Auth Listener
  useEffect(() => {
    const unsubscribe = api.onAuthChange(async (firebaseUser) => {
      if (firebaseUser) {
        try {
          // Fetch user data from Firestore
          const users = await api.get('users');
          const userProfile = users.find((u: any) => u.email === firebaseUser.email);
          
          if (userProfile) {
            setCurrentUser({ ...userProfile, status: 'En ligne' } as User);
          } else {
            // Fallback profile
            setCurrentUser({
              id: firebaseUser.uid,
              name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Utilisateur',
              email: firebaseUser.email || '',
              role: 'Employé',
              status: 'En ligne'
            } as User);
          }
          setIsAuthenticated(true);
        } catch (error) {
          console.error("Error fetching user profile:", error);
        }
      } else {
        setIsAuthenticated(false);
        setCurrentUser(null);
      }
      setIsAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    document.documentElement.classList.remove('dark');
    if (theme === 'dark') document.documentElement.classList.add('dark');
    document.body.style.background = theme === 'dark' ? '#0f172a' : 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)';
    localStorage.setItem('gesticar_theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.dir = language === 'arabic' ? 'rtl' : 'ltr';
    localStorage.setItem('gesticar_lang', language);
  }, [language]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    try {
      await api.login({ email: loginEmail, password: loginPassword });
      // Auth listener will handle the rest
      setLoginEmail('');
      setLoginPassword('');
    } catch (error: any) {
      console.error("Login error:", error);
      
      // Special case for initial setup: if user not found and it's the admin email, try to create it
      if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
        if (loginEmail.toLowerCase() === 'benabek.f@gmail.com' && loginPassword === 'administrateur') {
          try {
            const { createUserWithEmailAndPassword } = await import('firebase/auth');
            const { auth } = await import('./firebase');
            await createUserWithEmailAndPassword(auth, loginEmail, loginPassword);
            // Success! Auth listener will handle the rest
            return;
          } catch (signUpError) {
            console.error("Auto-signup error:", signUpError);
          }
        }
        setLoginError('Identifiants invalides. Vérifiez votre email ou mot de passe.');
      } else if (error.code === 'auth/too-many-requests') {
        setLoginError('Trop de tentatives. Veuillez réessayer plus tard.');
      } else {
        setLoginError('Une erreur est survenue lors de la connexion.');
      }
    }
  };

  const handleLogout = async () => {
    try {
      await api.logout();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  if (isAuthLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 font-bold animate-pulse">Chargement sécurisé...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1920')] bg-cover bg-center">
        <div className="glass w-full max-w-md p-10 rounded-[2.5rem] space-y-8 shadow-2xl relative overflow-hidden border border-white/20">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-600/10 rounded-full blur-3xl"></div>
          
          <div className="text-center relative z-10">
            <div className="w-20 h-20 bg-slate-900 rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-2xl shadow-slate-900/40 rotate-3">
              <ShieldCheck size={40} className="text-white" />
            </div>
            <h1 className="text-4xl font-black bg-gradient-to-r from-slate-900 to-blue-900 bg-clip-text text-transparent tracking-tight">GestiCar Pro</h1>
            <p className="text-slate-500 mt-2 font-bold uppercase text-[10px] tracking-widest">Contrôle d'accès sécurisé</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5 relative z-10">
            {loginError && (
              <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-start gap-3 animate-shake">
                <AlertCircle className="text-rose-500 shrink-0" size={18} />
                <p className="text-[11px] font-bold text-rose-600 leading-tight">{loginError}</p>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">Email d'accès</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                <input 
                  required
                  className="w-full glass bg-white/50 border border-white/50 rounded-2xl pl-12 pr-5 py-4 focus:ring-2 focus:ring-slate-900 outline-none font-bold transition-all" 
                  placeholder="nom@gesticar.ma" 
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">Clé de sécurité</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                <input 
                  required
                  className="w-full glass bg-white/50 border border-white/50 rounded-2xl pl-12 pr-5 py-4 focus:ring-2 focus:ring-slate-900 outline-none font-bold transition-all" 
                  type="password" 
                  placeholder="••••••••" 
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="w-full bg-slate-900 text-white py-5 rounded-[2rem] font-black shadow-xl shadow-slate-900/30 hover:bg-black active:scale-95 transition-all flex items-center justify-center gap-3 tracking-widest">
              SE CONNECTER <ShieldCheck size={18} />
            </button>
          </form>

          <div className="text-center text-[9px] font-black text-slate-400 uppercase tracking-tighter opacity-50">
            Système Certifié GestiCar Pro Cloud v2.9
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex ${theme === 'dark' ? 'dark text-slate-100' : 'text-slate-900'}`}>
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} onLogout={handleLogout} language={language} />
      <main className={`flex-1 transition-all duration-300 ${language === 'arabic' ? 'lg:mr-64' : 'lg:ml-64'}`}>
        <header className="sticky top-0 z-40 glass border-b border-white/30 px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 hover:bg-white/50 rounded-xl"><Menu size={24} /></button>
            <h2 className="text-xl font-black tracking-tight">{t[location.pathname.substring(1)] || t.dashboard}</h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex flex-col items-end mr-2">
              <div className="flex items-center gap-1.5">
                {currentUser?.role === 'Administrateur générale' && <Crown size={12} className="text-amber-500" />}
                <span className={`text-[10px] font-black uppercase tracking-widest ${currentUser?.role === 'Administrateur générale' ? 'text-amber-600' : 'text-blue-600'}`}>
                  {currentUser?.role}
                </span>
              </div>
              <span className="text-xs font-bold text-slate-700">{currentUser?.name}</span>
            </div>
            <button onClick={() => window.location.hash = '#/alerts'} className="p-3 glass-dark rounded-2xl relative hover:bg-white/50"><Bell size={20} /></button>
            <button onClick={() => window.location.hash = '#/settings'} className="p-3 glass-dark rounded-2xl hover:bg-white/50"><Settings size={20} /></button>
            <button onClick={() => window.location.hash = '#/profile'} className="flex items-center gap-3 p-1 pl-3 pr-1 glass-dark rounded-2xl hover:bg-white/50 border border-white/40">
               <div className={`w-9 h-9 rounded-xl text-white flex items-center justify-center font-black shadow-lg ${currentUser?.role === 'Administrateur générale' ? 'bg-gradient-to-br from-amber-500 to-orange-600' : 'bg-gradient-to-br from-blue-600 to-indigo-600'}`}>
                {currentUser?.name.charAt(0)}
              </div>
            </button>
          </div>
        </header>
        <div className="p-8 max-w-7xl mx-auto">
          <Routes>
            <Route path="/" element={<Dashboard language={language} />} />
            <Route path="/vehicles" element={<Vehicles />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/blacklist" element={<Blacklist />} />
            <Route path="/reservations" element={<Reservations />} />
            <Route path="/contracts" element={<Contracts />} />
            <Route path="/unpaid" element={<Unpaid />} />
            <Route path="/invoices" element={<Invoices />} />
            <Route path="/charges" element={<Charges />} />
            <Route path="/accounting" element={<Accounting />} />
            <Route path="/maintenance" element={<Maintenance />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="/settings" element={<SettingsPage onThemeChange={setTheme} onLangChange={setLanguage} currentTheme={theme} currentLang={language} />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/alerts" element={<AlertsPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default App;
