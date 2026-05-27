import React from 'react';
import { GraduationCap, Mail, Phone, MapPin, Github, Linkedin, Twitter, ArrowUp } from 'lucide-react';

const Footer = ({ setActivePage }) => {
  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative mt-auto border-t border-white/5 bg-dark-950/80 backdrop-blur-md overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute -top-24 -left-20 w-80 h-80 rounded-full bg-primary-900/10 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1: Brand details */}
          <div className="space-y-4">
            <div 
              onClick={() => handleNavClick('home')}
              className="flex items-center space-x-3 cursor-pointer group w-fit"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-600 to-primary-400 text-white shadow-md">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-dark-200">
                Edu<span className="text-primary-500">Sphere</span>
              </span>
            </div>
            <p className="text-dark-400 text-sm leading-relaxed">
              Empowering technical students with elite training programs mentored by industry leaders in modern tech fields.
            </p>
            <div className="flex space-x-3 pt-2">
              <a href="#" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-primary-600/30 hover:text-primary-400 flex items-center justify-center text-dark-300 transition-all duration-300">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-primary-600/30 hover:text-primary-400 flex items-center justify-center text-dark-300 transition-all duration-300">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-white/5 hover:bg-primary-600/30 hover:text-primary-400 flex items-center justify-center text-dark-300 transition-all duration-300">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation link mapping */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button onClick={() => handleNavClick('home')} className="text-dark-400 hover:text-primary-400 text-sm transition-colors duration-200">Home Portal</button>
              </li>
              <li>
                <button onClick={() => handleNavClick('courses')} className="text-dark-400 hover:text-primary-400 text-sm transition-colors duration-200">All Courses</button>
              </li>
              <li>
                <button onClick={() => handleNavClick('register')} className="text-dark-400 hover:text-primary-400 text-sm transition-colors duration-200">Register Now</button>
              </li>
              <li>
                <button onClick={() => handleNavClick('contact')} className="text-dark-400 hover:text-primary-400 text-sm transition-colors duration-200">Contact Support</button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact information */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">Headquarters</h3>
            <ul className="space-y-3 text-dark-400 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary-500 shrink-0 mt-0.5" />
                <span>100 Technology Park, Silicon Valley, CA 94025</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary-500 shrink-0" />
                <span>support@edusphere.edu</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary-500 shrink-0" />
                <span>+1 (555) 019-2834</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter mock form */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">Newsletter</h3>
            <p className="text-dark-400 text-sm mb-3">Subscribe to get training alerts and curriculum releases.</p>
            <form onSubmit={(e) => e.preventDefault()} className="flex space-x-2">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full px-3 py-2 text-sm rounded-lg glass-input border border-white/10 text-white placeholder-dark-500 focus:outline-none focus:border-primary-500" 
              />
              <button className="px-4 py-2 rounded-lg bg-primary-600 hover:bg-primary-500 text-white font-medium text-sm transition-colors duration-200">Join</button>
            </form>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-dark-500 text-sm">
            &copy; {new Date().getFullYear()} EduSphere Institute. All rights reserved.
          </p>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="mt-4 md:mt-0 flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-dark-300 hover:text-white text-xs transition-all duration-300"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
