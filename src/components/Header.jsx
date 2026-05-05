import React from 'react';
import { Link } from 'react-router-dom'; // Thêm import này
import SearchBar from './SearchBar';

const Header = ({ toggleMenu }) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          <div className="flex items-center flex-shrink-0">
            <button 
              onClick={toggleMenu}
              className="md:hidden mr-4 p-2 rounded-md text-gray-400 hover:text-white hover:bg-slate-800 focus:outline-none transition-colors"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Bấm vào Logo sẽ đưa người dùng về trang chủ (hoặc trang thống kê) */}
            <Link to="/" className="text-white font-bold text-lg sm:text-xl tracking-wide hidden sm:block hover:text-blue-400 transition-colors">
              IC & AI Base
            </Link>
          </div>
          
          {/* Khu vực Tìm kiếm và Navigation */}
          <div className="flex-1 flex justify-end items-center w-full max-w-2xl ml-4">
            
            {/* Nút đi tới trang Thống kê */}
            <Link 
              to="/stats" 
              className="hidden md:flex items-center mr-6 text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              <svg className="w-4 h-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Thống kê
            </Link>

            <div className="w-full max-w-lg">
              <SearchBar />
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;