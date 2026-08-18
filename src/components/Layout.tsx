import React, { useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Menu, X, Phone, Mail, MapPin } from 'lucide-react';

export function Layout() {
  const { profile, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.hash) {
      setTimeout(() => {
        const id = location.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          const y = element.getBoundingClientRect().top + window.pageYOffset - 80;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 100);
    }
  }, [location]);

  const navLinks = [
    { name: '홈', path: '/' },
    { name: '소개', path: '/#about' },
    { name: '서비스', path: '/#services' },
    { name: '후기', path: '/#reviews' },
    { name: '예약하기', path: '/book' },
    ...(profile?.role === 'admin' ? [{ name: '관리자', path: '/admin' }] : []),
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    setIsMobileMenuOpen(false);
    
    if (path.startsWith('/#') && location.pathname === '/') {
      e.preventDefault();
      const id = path.replace('/#', '');
      const element = document.getElementById(id);
      if (element) {
        const y = element.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
      // Update URL hash without jumping
      window.history.pushState(null, '', path);
    } else if (path === '/' && location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Absolute Transparent Header */}
      <header className="absolute top-0 w-full z-50 bg-black/10 backdrop-blur-sm text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-1">
              <span className="font-extrabold text-3xl tracking-tight drop-shadow-md">
                <span className="text-yellow-400">Clean</span><span className="text-blue-100">Day</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-8 font-medium text-sm">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={(e) => handleNavClick(e, link.path)}
                  className="hover:text-green-300 transition-colors uppercase tracking-wider"
                >
                  {link.name}
                </Link>
              ))}
              
              <div className="flex items-center space-x-4 pl-4 border-l border-white/30">
                {profile ? (
                  <div className="flex items-center space-x-4">
                    <Link to="/mypage" className="hover:text-green-300 transition-colors uppercase tracking-wider">
                      마이페이지
                    </Link>
                    <button onClick={logout} className="hover:text-green-300 transition-colors uppercase tracking-wider">
                      로그아웃
                    </button>
                  </div>
                ) : (
                  <Link to="/login" className="hover:text-green-300 transition-colors uppercase tracking-wider">
                    로그인
                  </Link>
                )}
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-white hover:text-green-300 focus:outline-none"
              >
                {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-[#104c82] p-4 space-y-4 shadow-xl">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={(e) => handleNavClick(e, link.path)}
                className="block text-base font-medium text-white hover:text-green-300"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-white/20">
              {profile ? (
                <div className="space-y-4">
                  <Link to="/mypage" onClick={() => setIsMobileMenuOpen(false)} className="block text-base font-medium text-white hover:text-green-300">
                    마이페이지 ({profile.name})
                  </Link>
                  <button onClick={() => { logout(); setIsMobileMenuOpen(false); }} className="block w-full text-left text-base font-medium text-red-300 hover:text-red-200">
                    로그아웃
                  </button>
                </div>
              ) : (
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="block text-base font-medium text-white hover:text-green-300">
                  로그인 / 회원가입
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#124b7a] text-white py-12 border-t-4 border-blue-600">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8 text-center md:text-left">
            {/* Logo */}
            <div>
              <span className="font-extrabold text-3xl tracking-tight">
                <span className="text-yellow-400">Clean</span>Day
              </span>
            </div>
            
            {/* Nav Links */}
            <div className="flex flex-wrap justify-center space-x-6 text-sm font-medium uppercase text-blue-100">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={(e) => handleNavClick(e, link.path)}
                  className="hover:text-yellow-400 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-center items-center gap-8 text-sm text-blue-200 border-t border-blue-500/50 pt-8">
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-yellow-400" />
              <span>서울특별시 강남구 테헤란로 123</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="w-5 h-5 text-yellow-400" />
              <span>+82 2 1588 0000</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-5 h-5 text-yellow-400" />
              <span>contact@cleanday.com</span>
            </div>
          </div>
          
          <div className="text-center text-xs text-blue-300 mt-12">
            © 2026 CLEANDAY. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </div>
  );
}
