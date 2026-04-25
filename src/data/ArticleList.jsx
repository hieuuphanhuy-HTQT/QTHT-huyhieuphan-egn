import React, { useState, useEffect } from 'react';
// Đảm bảo đường dẫn import đúng với cấu trúc thư mục của bạn
import SearchBar from '../components/SearchBar'; 
import Card from '../components/Card'; // Giả sử component Card của bạn nằm ở đây

const ArticleList = () => {
  // Biến lưu trữ danh sách tất cả bài viết
  const [articles, setArticles] = useState([]);
  // Biến lưu trữ từ khóa tìm kiếm
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Tải dữ liệu từ tệp JSON (thường nằm trong thư mục public)
    fetch('/data.json')
      .then(response => response.json())
      .then(data => setArticles(data))
      .catch(error => console.error('Lỗi tải dữ liệu JSON:', error));
  }, []);

  // Hàm lọc bài viết: kiểm tra xem tiêu đề hoặc mô tả có chứa từ khóa không
  const filteredArticles = articles.filter(article => {
    const titleMatch = article.title?.toLowerCase().includes(searchQuery.toLowerCase());
    const descMatch = article.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return titleMatch || descMatch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Gọi component SearchBar và truyền state vào */}
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      {/* Hiển thị danh sách thẻ */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArticles.length > 0 ? (
          filteredArticles.map(article => (
            <Card key={article.id} data={article} />
          ))
        ) : (
          <div className="col-span-full text-center py-12 text-gray-500 bg-gray-50 rounded-xl">
            Không tìm thấy tài liệu phù hợp với từ khóa "{searchQuery}".
          </div>
        )}
      </div>
    </div>
  );
};

export default ArticleList;