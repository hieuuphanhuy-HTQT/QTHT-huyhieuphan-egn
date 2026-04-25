import React, { useEffect, useState } from 'react';

const TableOfContents = ({ markdownContent }) => {
  const [headings, setHeadings] = useState([]);

  useEffect(() => {
    if (!markdownContent) return;

    // Quét nội dung Markdown tìm các dòng bắt đầu bằng #, ##, hoặc ###
    const regex = /^(#{1,3})\s+(.*)$/gm;
    const extractedHeadings = [];
    let match;

    while ((match = regex.exec(markdownContent)) !== null) {
      const level = match[1].length;
      const text = match[2].trim();
      // Thuật toán tạo ID giống hệt với thuật toán sẽ dùng ở react-markdown
      const id = text.toLowerCase().replace(/[\s_]+/g, '-').replace(/[^\w-]/g, '');
      
      extractedHeadings.push({ level, text, id });
    }

    setHeadings(extractedHeadings);
  }, [markdownContent]);

  if (headings.length === 0) return null;

  return (
    <nav className="sticky top-8 max-h-[calc(100vh-4rem)] overflow-y-auto p-5 bg-white border border-gray-100 rounded-xl shadow-sm">
      <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Mục lục</h3>
      <ul className="space-y-3">
        {headings.map((heading, index) => (
          <li 
            key={index} 
            className={`transition-colors hover:text-blue-600 ${
              heading.level === 1 ? 'ml-0 font-semibold text-gray-800' :
              heading.level === 2 ? 'ml-4 text-gray-600' : 'ml-8 text-sm text-gray-500'
            }`}
          >
            <a href={`#${heading.id}`} className="block w-full">{heading.text}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default TableOfContents;