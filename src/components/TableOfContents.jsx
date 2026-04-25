import React, { useEffect, useState, useRef } from 'react';

export default function TableOfContents() {
  const [headings, setHeadings] = useState([]);
  const [activeId, setActiveId] = useState('');
  
  // Dùng useRef để lưu trữ observer giúp dọn dẹp dễ dàng hơn
  const observerRef = useRef(null);

  useEffect(() => {
    // Hàm quét tìm tiêu đề và thiết lập IntersectionObserver
    const setupTableOfContents = () => {
      const articleContent = document.getElementById('article-content');
      
      // Chờ cho đến khi thẻ article-content xuất hiện và có nội dung bên trong
      if (!articleContent || articleContent.children.length === 0) {
          return; 
      }

      const elements = Array.from(articleContent.querySelectorAll('h2, h3'));
      
      if (elements.length === 0) return;

      const headingData = elements.map((elem) => {
        if (!elem.id) {
          elem.id = elem.innerText
            .toLowerCase()
            .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)+/g, '');
        }
        return {
          id: elem.id,
          text: elem.innerText,
          level: Number(elem.nodeName.charAt(1)),
        };
      });

      // Chỉ cập nhật state nếu danh sách tiêu đề thực sự thay đổi 
      // (để tránh render lại vô ích)
      setHeadings((prev) => {
          if (JSON.stringify(prev) !== JSON.stringify(headingData)) {
              return headingData;
          }
          return prev;
      });

      // Dọn dẹp observer cũ (nếu có) trước khi tạo cái mới
      if (observerRef.current) {
          observerRef.current.disconnect();
      }

      observerRef.current = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(entry.target.id);
            }
          });
        },
        { rootMargin: '-100px 0px -80% 0px' }
      );

      elements.forEach((elem) => observerRef.current.observe(elem));
    };

    // Cách an toàn hơn để đợi ReactMarkdown render thay vì dùng MutationObserver:
    // Thiết lập một vòng lặp nhỏ (interval) để kiểm tra DOM mỗi 500ms
    // Nó sẽ dừng lại ngay khi tìm thấy tiêu đề, hoặc sau 10 lần thử (5 giây).
    let attempts = 0;
    const checkInterval = setInterval(() => {
        const hTags = document.querySelectorAll('#article-content h2, #article-content h3');
        
        if (hTags.length > 0) {
            setupTableOfContents();
            clearInterval(checkInterval); // Ngắt lặp ngay khi thành công
        }
        
        attempts++;
        if (attempts >= 10) {
             clearInterval(checkInterval); // Ngừng tìm kiếm sau 5s để tiết kiệm tài nguyên
        }
    }, 500);

    // Dọn dẹp khi component unmount
    return () => {
      clearInterval(checkInterval);
      if (observerRef.current) {
          observerRef.current.disconnect();
      }
    };
  }, []); // Vẫn giữ dependency array rỗng

  if (headings.length === 0) return null;

  return (
    <nav className="sticky top-24 p-5 bg-white rounded-xl shadow-sm border border-gray-100">
      <h4 className="text-lg font-bold mb-4 text-gray-800 uppercase tracking-wider text-sm">
        Nội dung chính
      </h4>
      <ul className="space-y-3 text-sm">
        {headings.map((heading) => (
          <li
            key={heading.id}
            style={{ paddingLeft: heading.level === 3 ? '1.5rem' : '0' }}
          >
            <a
              href={`#${heading.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(heading.id).scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                });
              }}
              className={`block transition-all duration-200 border-l-2 pl-3 ${
                activeId === heading.id
                  ? 'border-blue-600 text-blue-700 font-semibold'
                  : 'border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300'
              }`}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}