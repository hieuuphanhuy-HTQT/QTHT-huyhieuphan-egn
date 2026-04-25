import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import ArticleDetail from './pages/ArticleDetail'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Đường dẫn gốc "/" sẽ trỏ về trang Home */}
        <Route path="/" element={<Home />} />
        {/* Đường dẫn có dạng "/post/ten-bai-viet" sẽ trỏ về trang đọc chi tiết */}
        <Route path="/post/:id" element={<ArticleDetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App