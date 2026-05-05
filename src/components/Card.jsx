import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Card = ({ title, description, category, path }) => {
  // Lấy đường dẫn hiện tại của trình duyệt
  const location = useLocation();
  // Kiểm tra xem đường dẫn của thẻ này có trùng với đường dẫn hiện tại không
  const isActive = location.pathname === path;

  return (
    <Link to={path || "/"} className="block">
      <div className={`p-4 mb-4 border rounded-lg transition-all cursor-pointer ${
        // Nếu đang active: viền xanh, nền xanh nhạt. Nếu không: viền xám, nền trắng
        isActive 
          ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500 shadow-md' 
          : 'border-gray-200 bg-white shadow-sm hover:shadow-md'
      }`}>
        <span className={`text-xs font-semibold px-2 py-1 rounded-full mb-2 inline-block ${
          isActive ? 'text-blue-800 bg-blue-200' : 'text-blue-700 bg-blue-50'
        }`}>
          {category || "Tài liệu"}
        </span>
        
        <h3 className="text-base font-bold text-slate-800 mb-1 leading-tight">
          {title}
        </h3>
        
        <p className={`text-sm line-clamp-2 ${isActive ? 'text-slate-700' : 'text-slate-600'}`}>
          {description}
        </p>
      </div>
    </Link>
  );
};

export default Card;