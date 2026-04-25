import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import metadata from '../data/metadata.json';

function ArticleDetail() {
  const { slug } = useParams();
  const [content, setContent] = useState('');
  const [headings, setHeadings] = useState([]);

  useEffect(() => {
    const post = metadata.find(item => item.slug === slug);
    const filePath = post ? post.fileUrl : `/content/${slug}.md`;

    fetch(filePath)
      .then(res => res.text())
      .then(text => {
        setContent(text);
        // Tự động tìm các tiêu đề ## để làm mục lục
        const lines = text.split('\n');
        const extractedHeadings = lines
          .filter(line => line.startsWith('## '))
          .map(line => line.replace('## ', '').trim());
        setHeadings(extractedHeadings);
      })
      .catch(err => setContent("Không thể tải bài viết."));
  }, [slug]);

  // Hàm tạo ID cho tiêu đề để mục lục có thể nhảy đến đúng chỗ
  const slugify = (text) => text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8">
        
        {/* CỘT BÊN TRÁI: MỤC LỤC (Sticky - Luôn đi theo khi cuộn chuột) */}
        <aside className="hidden md:block w-64">
          <div className="sticky top-10">
            <Link to="/" className="text-blue-600 font-medium hover:underline mb-6 block">
              &larr; Quay lại Trạm Dữ Liệu
            </Link>
            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Mục lục</h3>
              <ul className="space-y-3">
                {headings.map((h, i) => (
                  <li key={i}>
                    <a href={`#${slugify(h)}`} className="text-gray-600 hover:text-blue-600 text-sm transition-colors">
                      {h}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        {/* CỘT GIỮA: NỘI DUNG BÀI VIẾT */}
        <main className="flex-1">
          <article className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100">
            <ReactMarkdown
              components={{
                h1: ({children}) => <h1 className="text-3xl font-extrabold text-blue-900 mb-6">{children}</h1>,
                h2: ({children}) => {
                  const id = slugify(String(children));
                  return <h2 id={id} className="text-2xl font-bold text-gray-800 mt-10 mb-4 border-b pb-2">{children}</h2>;
                },
                p: ({children}) => <p className="text-gray-600 leading-relaxed mb-5 text-lg">{children}</p>,
                code: ({inline, children}) => (
                  inline ? <code className="bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded font-mono text-sm">{children}</code>
                         : <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg my-6 overflow-x-auto"><code>{children}</code></pre>
                )
              }}
            >
              {content}
            </ReactMarkdown>
          </article>
        </main>
      </div>
    </div>
  );
}

export default ArticleDetail;