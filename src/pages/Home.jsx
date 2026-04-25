import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import metadata from '../data/metadata.json';
import SearchBar from '../components/SearchBar'; // Nhập component thanh tìm kiếm

function Home() {
  // 1. Tạo state để lưu trữ từ khóa tìm kiếm
  const [searchQuery, setSearchQuery] = useState('');

  // 2. Lọc dữ liệu bài viết dựa trên từ khóa (tìm trong tiêu đề, mô tả hoặc danh mục)
  const filteredPosts = metadata.filter((post) => {
    const keyword = searchQuery.toLowerCase();
    const titleMatch = post.title?.toLowerCase().includes(keyword);
    const excerptMatch = post.excerpt?.toLowerCase().includes(keyword);
    const categoryMatch = post.category?.toLowerCase().includes(keyword);
    
    return titleMatch || excerptMatch || categoryMatch;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-extrabold text-blue-800">Trạm Dữ Liệu Vi Mạch & AI</h1>
        <p className="text-gray-600 mt-3 text-lg">Nơi lưu trữ và tra cứu kiến thức thiết kế phần cứng</p>
      </header>

      {/* 3. Đặt thanh tìm kiếm ngay dưới header */}
      <div className="max-w-4xl mx-auto mb-8">
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      </div>

      <main className="max-w-4xl mx-auto grid gap-6 md:grid-cols-2">
        {/* 4. Render danh sách đã được lọc (filteredPosts) thay vì toàn bộ metadata */}
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <div key={post.id} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wider bg-blue-50 px-2 py-1 rounded">
                  {post.category}
                </span>
                <h2 className="text-xl font-bold text-gray-900 mt-3">{post.title}</h2>
                <p className="text-gray-600 mt-2 text-sm leading-relaxed">{post.excerpt}</p>
              </div>
              
              <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4">
                <span className="text-xs text-gray-400">{post.date}</span>
                <Link to={`/post/${post.slug}`} className="text-blue-600 font-medium text-sm hover:underline hover:text-blue-800">
                  Đọc tài liệu →
                </Link>
              </div>
            </div>
          ))
        ) : (
          /* 5. Giao diện hiển thị khi không tìm thấy kết quả nào */
          <div className="col-span-full text-center py-12 text-gray-500 bg-white rounded-xl border border-gray-100 shadow-sm">
            <p className="text-lg">Không tìm thấy tài liệu nào khớp với từ khóa <span className="font-semibold text-gray-800">"{searchQuery}"</span>.</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default Home;