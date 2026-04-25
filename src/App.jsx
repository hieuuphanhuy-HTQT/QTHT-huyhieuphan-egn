import { useState, useEffect } from 'react';
import './App.css'; 

// Hàm tạo "slug" (chuyển chữ có dấu thành không dấu, thêm gạch ngang để làm ID)
function generateSlug(text) {
  return text
    .toString()
    .normalize('NFD')                   // Tách dấu ra khỏi chữ
    .replace(/[\u0300-\u036f]/g, '')    // Xóa dấu
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')               // Đổi khoảng trắng thành gạch ngang
    .replace(/[^\w-]+/g, '')            // Xóa ký tự đặc biệt
    .replace(/--+/g, '-');              // Xóa gạch ngang thừa
}

function parseMarkdownAndTOC(markdown) {
  if (!markdown) return { html: '', toc: [] };
  
  let html = markdown;
  const toc = []; // Mảng chứa dữ liệu mục lục

  // 1. Code Blocks
  const codeBlockRegex = new RegExp('```(\\w*)\\n([\\s\\S]*?)```', 'g');
  html = html.replace(codeBlockRegex, '<pre><code>$2</code></pre>');
  
  // 2. Inline Code
  const inlineCodeRegex = new RegExp('`([^`]+)`', 'g');
  html = html.replace(inlineCodeRegex, '<code>$1</code>');
  
  // 3. Tiêu đề (Headings) - Quét và gắn ID đồng thời tạo Mục lục
  html = html.replace(/^(#{1,3})\s+(.*)$/gm, (match, hashes, title) => {
    const level = hashes.length; // Đếm số dấu # (1=H1, 2=H2, 3=H3)
    const id = generateSlug(title); // Tạo ID
    
    // Đẩy dữ liệu vào mảng mục lục
    toc.push({ id, title, level });

    // Trả về thẻ HTML có chứa ID để bấm vào nó sẽ cuộn tới
    return `<h${level} id="${id}">${title}</h${level}>`;
  });
  
  // 4. In đậm và xuống dòng
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\n\n/g, '<br><br>');

  return { html, toc };
}

function App() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [markdownData, setMarkdownData] = useState({ html: '', toc: [] }); // Cập nhật State
  const [loadingDoc, setLoadingDoc] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');

  useEffect(() => {
    fetch('/database.json')
      .then((res) => {
        if (!res.ok) throw new Error("Lỗi tải CSDL");
        return res.json();
      })
      .then((data) => {
        setDocuments(data.documents);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleCardClick = async (doc) => {
    setSelectedDoc(doc);       
    setLoadingDoc(true);       
    setMarkdownData({ html: '', toc: [] });       

    try {
      const response = await fetch(doc.markdown_url);
      if (!response.ok) throw new Error("Không tìm thấy tệp: " + doc.markdown_url);
      
      const text = await response.text();
      // Gọi hàm mới: Nhận về cả HTML và TOC
      const parsedData = parseMarkdownAndTOC(text);
      setMarkdownData(parsedData);
    } catch (err) {
      setMarkdownData({ html: `<p style="color:red;">Lỗi: ${err.message}</p>`, toc: [] });
    } finally {
      setLoadingDoc(false);
    }
  };

  // Cuộn mượt (Smooth scroll) khi bấm vào mục lục
  const scrollToHeading = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const categories = ['Tất cả', ...new Set(documents.map(doc => doc.category))];
  const filteredDocs = documents.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          doc.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Tất cả' || doc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) return <p className="app-container">Đang tải hệ thống...</p>;
  if (error) return <p className="app-container" style={{color: 'red'}}>Lỗi: {error}</p>;

  return (
    <div className="app-container">
      
      {!selectedDoc && (
        <>
          <h1 className="header-title">Hệ thống Tài liệu Vi mạch & AI</h1>
          <div className="search-container">
            <input 
              type="text" className="search-input" 
              placeholder="Tìm kiếm tài liệu..."
              value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
            />
            <select 
              className="category-select"
              value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map((cat, index) => <option key={index} value={cat}>{cat}</option>)}
            </select>
          </div>

          {filteredDocs.length === 0 && <p>Không tìm thấy tài liệu nào.</p>}

          <div className="card-grid">
            {filteredDocs.map((doc) => (
              <div key={doc.id} className="doc-card" onClick={() => handleCardClick(doc)}>
                <div className="card-category">{doc.category}</div>
                <h3 className="card-title">{doc.title}</h3>
                <p className="card-desc">{doc.description}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {selectedDoc && (
        <div style={{ animation: 'fadeIn 0.3s' }}>
          <button className="btn-back" onClick={() => setSelectedDoc(null)}>
            ← Quay lại danh sách
          </button>
          
          <div style={{ fontSize: '0.95em', color: '#64748b', marginBottom: '20px' }}>
            Chuyên mục: <strong>{selectedDoc.category}</strong> | Cập nhật: {selectedDoc.date}
          </div>

          {loadingDoc ? (
            <p>Đang tải nội dung tài liệu...</p>
          ) : (
            // BỐ CỤC CHIA CỘT MỚI
            <div className="article-layout">
              {/* CỘT TRÁI: Nội dung */}
              <div className="article-content">
                <div 
                  className="markdown-body"
                  dangerouslySetInnerHTML={{ __html: markdownData.html }} 
                />
              </div>

              {/* CỘT PHẢI: Mục lục (Chỉ hiện khi có dữ liệu) */}
              {markdownData.toc.length > 0 && (
                <div className="toc-sidebar">
                  <div className="toc-title">Nội dung bài viết</div>
                  <ul className="toc-list">
                    {markdownData.toc.map((item, index) => (
                      <li key={index} className={`toc-item level-${item.level}`}>
                        <a 
                          href={`#${item.id}`} 
                          className="toc-link"
                          onClick={(e) => scrollToHeading(e, item.id)}
                        >
                          {item.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;