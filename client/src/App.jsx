import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Courses from './pages/Courses';
import Register from './pages/Register';
import Contact from './pages/Contact';
import { AlertCircle, CheckCircle, X } from 'lucide-react';

const App = () => {
  const [activePage, setActivePage] = useState('home');
  const [selectedCourse, setSelectedCourse] = useState('');
  const [toasts, setToasts] = useState([]);

  // Breathtaking, custom floating Toast Notification Dispatcher
  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);

    // Auto dismiss after 4 seconds
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Select page rendering
  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home setActivePage={setActivePage} />;
      case 'courses':
        return (
          <Courses 
            setActivePage={setActivePage} 
            setSelectedCourse={setSelectedCourse} 
          />
        );
      case 'register':
        return (
          <Register 
            selectedCourse={selectedCourse} 
            setSelectedCourse={setSelectedCourse} 
            showToast={showToast}
          />
        );
      case 'contact':
        return <Contact showToast={showToast} />;
      default:
        return <Home setActivePage={setActivePage} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen relative selection:bg-primary-500 selection:text-white">
      {/* Decorative background grid mesh & glow spheres */}
      <div className="absolute top-0 inset-0 -z-50 bg-[#070b13] overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-primary-900/10 blur-3xl"></div>
        <div className="absolute bottom-10 right-1/4 w-[600px] h-[600px] rounded-full bg-secondary-900/5 blur-3xl"></div>
      </div>

      {/* 1. Header Navigation */}
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      {/* 2. Main Page Render viewport */}
      <main className="flex-grow">
        {renderPage()}
      </main>

      {/* 3. Footer */}
      <Footer setActivePage={setActivePage} />

      {/* 4. Beautiful Stack of Floating Glassmorphic Alert Toasts */}
      <div className="fixed top-24 right-4 z-50 flex flex-col space-y-3.5 max-w-sm w-full px-4 pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start space-x-3.5 p-4.5 rounded-2xl glass-panel shadow-2xl transition-all duration-500 transform translate-x-0 border-l-4 animate-slide-in ${
              toast.type === 'success' 
                ? 'border-l-secondary-500 bg-secondary-950/70 border-white/5' 
                : 'border-l-red-500 bg-red-950/70 border-white/5'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle className="w-5.5 h-5.5 text-secondary-400 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5.5 h-5.5 text-red-400 shrink-0 mt-0.5" />
            )}
            
            <div className="flex-grow">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-0.5">
                {toast.type === 'success' ? 'Success Notification' : 'Attention Required'}
              </h4>
              <p className="text-xs text-dark-200 leading-relaxed font-medium">
                {toast.message}
              </p>
            </div>

            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 text-dark-400 hover:text-white rounded-lg hover:bg-white/5 transition-all duration-300"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
