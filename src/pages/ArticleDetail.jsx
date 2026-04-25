import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { materialDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

// 1. Nhúng component mục lục vào trang
import TableOfContents from '../components/TableOfContents';

const ArticleDetail = () => {
  const { id } = useParams();
  const [content, setContent] = useState('');

  // Lấy nội dung file Markdown từ thư mục public/content/
  useEffect(() => {
    fetch(`/content/${id}.md`)
      .then((res) => {
        if (!res.ok) throw new Error("Không tìm thấy file");
        return res.text();
      })
      .then((text) => setContent(text))
      .catch((err) => console.error("Lỗi khi tải bài viết:", err));
  }, [id]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 bg-gray-50 min-h-screen">
      
      {/* Khung chia 2 cột */}
      <div className="flex flex-col lg:flex-row gap-10">
        
        {/* CỘT TRÁI: HIỂN THỊ NỘI DUNG MARKDOWN */}
        <div className="lg:w-3/4">
          {/* QUAN TRỌNG: Đã thêm id="article-content" vào thẻ article này để mục lục có thể quét được */}
          <article 
            id="article-content" 
            className="prose prose-slate prose-blue max-w-none bg-white p-8 rounded-xl shadow-sm border border-gray-200 lg:prose-lg"
          >
            <ReactMarkdown
              children={content}
              components={{
                code({node, inline, className, children, ...props}) {
                  const match = /language-(\w+)/.exec(className || '');
                  return !inline && match ? (
                    <SyntaxHighlighter
                      {...props}
                      children={String(children).replace(/\n$/, '')}
                      style={materialDark}
                      language={match[1]}
                      PreTag="div"
                      showLineNumbers={true}
                    />
                  ) : (
                    <code {...props} className={`bg-gray-100 text-blue-600 px-1.5 py-0.5 rounded font-semibold ${className || ''}`}>
                      {children}
                    </code>
                  )
                }
              }}
            />
          </article>
        </div>

        {/* CỘT PHẢI: HIỂN THỊ MỤC LỤC */}
        <div className="lg:w-1/4 hidden lg:block relative">
          <TableOfContents />
        </div>

      </div>
    </div>
  );
};

export default ArticleDetail;