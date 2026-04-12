import { useState } from 'react';
import { Search, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // 搜索逻辑可以在这里实现
    console.log('Searching for:', searchQuery);
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-white shadow-md fixed w-full z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">H</span>
            </div>
            <span className="text-xl font-bold text-blue-800">Hermes Hub</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`font-medium ${isActive('/') ? 'text-blue-800' : 'text-gray-600 hover:text-blue-800'}`}
            >
              首页
            </Link>
            <Link 
              to="/docs" 
              className={`font-medium ${isActive('/docs') ? 'text-blue-800' : 'text-gray-600 hover:text-blue-800'}`}
            >
              文档
            </Link>
            <Link 
              to="/resources" 
              className={`font-medium ${isActive('/resources') ? 'text-blue-800' : 'text-gray-600 hover:text-blue-800'}`}
            >
              资源
            </Link>
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="搜索Hermes相关内容..."
                className="pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            </form>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link 
              to="/" 
              className={`block font-medium ${isActive('/') ? 'text-blue-800' : 'text-gray-600'}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              首页
            </Link>
            <Link 
              to="/docs" 
              className={`block font-medium ${isActive('/docs') ? 'text-blue-800' : 'text-gray-600'}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              文档
            </Link>
            <Link 
              to="/resources" 
              className={`block font-medium ${isActive('/resources') ? 'text-blue-800' : 'text-gray-600'}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              资源
            </Link>
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="搜索Hermes相关内容..."
                className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            </form>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;