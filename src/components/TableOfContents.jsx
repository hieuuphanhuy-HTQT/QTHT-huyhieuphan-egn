import React from 'react';

const TableOfContents = ({ headings }) => {
  if (!headings || headings.length === 0) return null;

  // Hàm xử lý cuộn mượt đến thẻ heading tương ứng
  const scrollToHeading = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      // Cuộn đến phần tử, chừa một khoảng trống 100px ở trên cho Header
      const y = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="sticky top-24 max-h-[80vh] overflow-y-auto pr-2">
      <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4 border-b pb-2">
        Nội dung bài viết
      </h3>
      <ul className="space-y-3 text-sm text-slate-600">
        {headings.map((heading, index) => (
          <li
            key={index}
            className={`hover:text-blue-600 transition-colors ${
              // Thụt lề nếu là thẻ H3 (Heading cấp nhỏ hơn)
              heading.level === 3 ? 'ml-4 list-disc list-inside text-slate-500' : 'font-medium text-slate-800'
            }`}
          >
            <a 
              href={`#${heading.id}`}
              onClick={(e) => scrollToHeading(e, heading.id)}
              className="hover:underline"
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TableOfContents;