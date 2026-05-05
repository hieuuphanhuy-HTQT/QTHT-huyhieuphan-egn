import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import TableOfContents from './components/TableOfContents';

// Import kho dữ liệu ảo
import { mockMarkdownContent } from './data/mockData';

const generateId = (text) => {
  return String(text).toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "") 
    .replace(/[^a-z0-9]+/g, '-') 
    .replace(/(^-|-$)+/g, ''); 
};

const DocumentViewer = () => {
  const { slug } = useParams();
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [headings, setHeadings] = useState([]);

  useEffect(() => {
    // Giả lập độ trễ mạng (300ms) để UI load mượt mà
    setLoading(true);
    
    setTimeout(() => {
      // Lấy dữ liệu từ object ảo thay vì fetch
      const text = mockMarkdownContent[slug];

      if (text) {
        setContent(text);
        // Quét tạo mục lục động
        const headingRegex = /^(#{2,3})\s+(.+)$/gm;
        const extractedHeadings = [];
        let match;
        while ((match = headingRegex.exec(text)) !== null) {
          extractedHeadings.push({
            level: match[1].length,
            text: match[2].trim(),
            id: generateId(match[2].trim())
          });
        }
        setHeadings(extractedHeadings);
      } else {
        setContent("# Bài viết chưa có nội dung hoặc không tồn tại.");
        setHeadings([]);
      }
      setLoading(false);
    }, 300);

  }, [slug]);

  if (loading) {
    return <div className="flex justify-center p-10 text-slate-500">Đang tải tài liệu...</div>;
  }

  return (
    <div className="flex flex-col lg:flex-row gap-8 relative">
      <div className="flex-1 prose prose-slate max-w-none">
        <ReactMarkdown 
          remarkPlugins={[remarkGfm]}
          components={{
            h2: ({node, children, ...props}) => <h2 id={generateId(children)} {...props}>{children}</h2>,
            h3: ({node, children, ...props}) => <h3 id={generateId(children)} {...props}>{children}</h3>,
            code({node, inline, className, children, ...props}) {
              const match = /language-(\w+)/.exec(className || '');
              return !inline && match ? (
                <SyntaxHighlighter style={vscDarkPlus} language={match[1]} PreTag="div" className="rounded-md my-4 shadow-md text-sm" {...props}>
                  {String(children).replace(/\n$/, '')}
                </SyntaxHighlighter>
              ) : (
                <code className="bg-slate-100 text-pink-600 px-1.5 py-0.5 rounded text-sm font-semibold" {...props}>{children}</code>
              )
            }
          }}
        >
          {content}
        </ReactMarkdown>
      </div>

      <div className="hidden lg:block w-64 flex-shrink-0">
        <TableOfContents headings={headings} />
      </div>
    </div>
  );
};

export default DocumentViewer;