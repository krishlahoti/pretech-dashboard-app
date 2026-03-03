import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LoginScreen } from './components/LoginScreen';
import { MainMenu } from './components/MainMenu';
import { FactoryDashboard } from './components/FactoryDashboard';
import { Screen, FactoryLocation } from './types';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [selectedLocation, setSelectedLocation] = useState<FactoryLocation | null>(null);
  const [loginError, setLoginError] = useState<string | null>(null);

  const handleLogin = (username: string, password: string) => {
    if (username === 'admin' && password === 'admin') {
      setLoginError(null);
      setCurrentScreen('menu');
    } else {
      setLoginError('Incorrect Username or password');
    }
  };

  const handleSelectLocation = (location: FactoryLocation) => {
    setSelectedLocation(location);
    setCurrentScreen('dashboard');
  };

  const handleBackToMenu = () => {
    setCurrentScreen('menu');
  };

  const handleLogout = () => {
    setCurrentScreen('login');
    setSelectedLocation(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-violet-100 selection:text-violet-900">
      <AnimatePresence mode="wait">
        {currentScreen === 'login' && (
          <motion.div
            key="login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <LoginScreen onLogin={handleLogin} error={loginError} />
          </motion.div>
        )}

        {currentScreen === 'menu' && (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <MainMenu 
              onSelectLocation={handleSelectLocation} 
              onLogout={handleLogout} 
            />
          </motion.div>
        )}

        {currentScreen === 'dashboard' && selectedLocation && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <FactoryDashboard 
              location={selectedLocation} 
              onBack={handleBackToMenu} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
