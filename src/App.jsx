import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom'; // 1. Import thêm useLocation
import Header from './components/Header';
import ArticleList from './data/ArticleList'; 
import DocumentViewer from './DocumentViewer';
import StatDashboard from './pages/StatDashboard';

const App = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // 2. Lấy đường dẫn hiện tại
  const location = useLocation();
  // 3. Kiểm tra xem có phải đang ở trang chủ không
  const isHomePage = location.pathname === '/';

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 overflow-hidden">
      <Header toggleMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />

      <div className="flex flex-1 max-w-screen-2xl mx-auto w-full relative">
        
        {/* Overlay che màn hình trên Mobile khi mở menu */}
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-slate-900/50 z-40 md:hidden backdrop-blur-sm" 
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>
        )}

        {/* Sidebar: Chỉ hiển thị (render) khi KHÔNG phải trang chủ */}
        {!isHomePage && (
          <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-white border-r shadow-xl md:shadow-none transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
            <div className="h-16 flex items-center px-4 border-b md:hidden bg-slate-50">
              <span className="font-bold text-slate-800 text-lg">Danh mục tài liệu</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="ml-auto p-2 text-slate-500 hover:text-slate-800">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="overflow-y-auto h-[calc(100vh-4rem)] md:h-[calc(100vh-4rem)] pb-10">
              <div onClick={() => setIsMobileMenuOpen(false)}>
                <ArticleList /> 
              </div>
            </div>
          </aside>
        )}

        {/* Khu vực hiển thị nội dung chính */}
        {/* Đổi style linh hoạt: Nếu là trang chủ thì xóa padding/margin/border để mở rộng toàn viền */}
        <main className={`flex-1 overflow-x-hidden relative transition-all duration-300 ${
          isHomePage 
            ? 'p-0 m-0 bg-slate-50 flex flex-col' 
            : 'p-4 lg:p-10 bg-white shadow-sm md:m-4 md:rounded-xl md:border'
        }`}>
           <Routes>
              
              {/* TRANG CHỦ MẶC ĐỊNH */}
              <Route path="/" element={
                <div className="flex flex-col items-center justify-center flex-1 w-full text-center px-4 relative overflow-hidden">
                  
                  {/* Các icon trang trí phân bổ rộng hơn ra toàn màn hình */}
                  <div className="absolute top-1/4 left-[10%] text-5xl animate-bounce opacity-70">🌸</div>
                  <div className="absolute bottom-1/4 right-[10%] text-6xl animate-pulse opacity-70">🤖</div>
                  <div className="absolute top-[15%] right-[20%] text-4xl animate-bounce opacity-70" style={{ animationDelay: '1s' }}>✨</div>
                  <div className="absolute bottom-[20%] left-[20%] text-5xl animate-bounce opacity-70" style={{ animationDelay: '0.5s' }}>🚀</div>
                  <div className="absolute top-[40%] left-[5%] text-4xl animate-pulse opacity-50" style={{ animationDelay: '0.2s' }}>⚡</div>

                  {/* Khối Card nội dung chính */}
                  <div className="bg-white/80 backdrop-blur-md p-10 md:p-16 rounded-[3rem] shadow-[0_8px_30px_rgb(0,0,0,0.06)] border-2 border-pink-100 max-w-3xl relative z-10 transition-transform hover:scale-[1.02] duration-300 mx-auto mt-[-5vh]">
                    
                    <div className="text-7xl md:text-8xl mb-8 flex justify-center space-x-4">
                      <span className="hover:rotate-12 transition-transform cursor-pointer drop-shadow-md">💻</span>
                      <span className="hover:-rotate-12 transition-transform cursor-pointer drop-shadow-md">🐹</span>
                    </div>

                    <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-pink-500 mb-6 tracking-tight leading-tight">
                      Chào mừng đến với thế giới Vi mạch!
                    </h1>
                    
                    <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed font-medium">
                      Trạm lưu trữ kiến thức bí mật về <strong className="text-violet-600">Semiconductor</strong> và <strong className="text-pink-600">AI Hardware</strong> của Phan Huy Hiệu.
                      <br className="hidden md:block mt-3" />
                      Hãy tìm kiếm tài liệu ở thanh công cụ phía trên để bắt đầu khám phá nhé! 👆
                    </p>
                  </div>
                </div>
              } />

              {/* Trang đọc bài viết */}
              <Route path="/docs/:slug" element={<DocumentViewer />} />

              {/* Trang thống kê hệ thống */}
              <Route path="/stats" element={<StatDashboard />} />
              
           </Routes>
        </main>

      </div>
    </div>
  );
};

export default App;