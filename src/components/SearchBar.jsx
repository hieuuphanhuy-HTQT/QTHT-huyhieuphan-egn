import { useState, useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import Fuse from 'fuse.js';

// Import cả danh sách bài và nội dung chi tiết
import { postsData, mockMarkdownContent } from '../data/mockData';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const searchRef = useRef(null);

  // 1. Chuẩn bị dữ liệu tìm kiếm toàn văn bản (Full-text data)
  // Gộp content vào từng bài viết để Fuse.js quét qua
  const fullTextData = useMemo(() => postsData.map(post => ({
    ...post,
    content: mockMarkdownContent[post.slug] || ""
  })), []);

  // 2. Cấu hình Fuse.js cho Full-text Search
  const fuse = useMemo(() => new Fuse(fullTextData, {
    keys: [
      { name: 'title', weight: 2.0 },       // Ưu tiên tiêu đề nhất
      { name: 'category', weight: 1.5 },    // Ưu tiên danh mục nhì
      { name: 'description', weight: 1.0 }, 
      { name: 'content', weight: 0.5 }      // Quét cả nội dung sâu bên trong
    ],
    includeScore: true,
    ignoreLocation: true, // RẤT QUAN TRỌNG: Cho phép tìm từ khóa nằm sâu trong bài
    threshold: 0.3,       // Độ mờ của tìm kiếm
  }), [fullTextData]);

  // Xử lý khi gõ tìm kiếm
  const handleSearch = (e) => {
    const { value } = e.target;
    setQuery(value);

    if (value.trim().length > 1) {
      const searchResults = fuse.search(value);
      setResults(searchResults.map(result => result.item));
      setIsOpen(true);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  };

  // Đóng kết quả tìm kiếm khi click ra ngoài
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative w-full max-w-lg mx-auto" ref={searchRef}>
      {/* Giao diện ô input chuyên nghiệp hơn với icon giả lập */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          value={query}
          onChange={handleSearch}
          onFocus={() => query.length > 1 && setIsOpen(true)}
          placeholder="Tìm kiếm tài liệu, mã code, thuật ngữ..."
          className="w-full pl-10 pr-4 py-2 text-sm text-gray-800 bg-slate-800 border border-slate-700 focus:bg-white focus:border-blue-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors placeholder-slate-400 focus:placeholder-gray-400"
        />
      </div>

      {/* Hiển thị kết quả tìm kiếm (Dropdown) */}
      {isOpen && results.length > 0 && (
        <div className="absolute right-0 z-50 w-full mt-2 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden">
          <div className="max-h-96 overflow-y-auto">
            <div className="py-2 px-3 bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Kết quả tìm kiếm toàn dữ liệu ({results.length})
            </div>
            <ul className="divide-y divide-gray-100">
              {results.map((post) => (
                <li key={post.id}>
                  <Link
                    to={post.path}
                    onClick={() => {
                      setIsOpen(false);
                      setQuery(''); // Tùy chọn: Xóa text sau khi click
                    }}
                    className="block px-4 py-3 hover:bg-blue-50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="text-sm font-bold text-blue-700">{post.title}</div>
                      <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                        {post.category}
                      </span>
                    </div>
                    <div className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                      {/* Cắt một phần nhỏ nội dung để hiển thị (preview) nếu cần, ở đây tạm dùng description */}
                      {post.description}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Báo lỗi khi không tìm thấy */}
      {isOpen && results.length === 0 && query.length > 1 && (
        <div className="absolute right-0 z-50 w-full mt-2 bg-white rounded-lg shadow-xl border border-gray-200 p-6 text-center">
          <svg className="mx-auto h-8 w-8 text-slate-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm text-slate-600 font-medium">Không tìm thấy kết quả nào cho "{query}"</p>
          <p className="text-xs text-slate-400 mt-1">Vui lòng thử lại với từ khóa khác.</p>
        </div>
      )}
    </div>
  );
};

export default SearchBar;