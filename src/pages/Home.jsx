import { Link } from 'react-router-dom'
import metadata from '../data/metadata.json'

function Home() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-blue-800">Trạm Dữ Liệu Vi Mạch & AI</h1>
        <p className="text-gray-600 mt-3 text-lg">Nơi lưu trữ và tra cứu kiến thức thiết kế phần cứng</p>
      </header>

      <main className="max-w-4xl mx-auto grid gap-6 md:grid-cols-2">
        {metadata.map((post) => (
          <div key={post.id} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider bg-blue-50 px-2 py-1 rounded">
                {post.category}
              </span>
              <h2 className="text-xl font-bold text-gray-900 mt-3">{post.title}</h2>
              <p className="text-gray-600 mt-2 text-sm leading-relaxed">{post.excerpt}</p>
            </div>
            
            <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4">
              <span className="text-xs text-gray-400">{post.date}</span>
              {/* Thay thẻ button cũ bằng thẻ Link của React Router để chuyển trang */}
              <Link to={`/post/${post.slug}`} className="text-blue-600 font-medium text-sm hover:underline hover:text-blue-800">
                Đọc tài liệu →
              </Link>
            </div>
          </div>
        ))}
      </main>
    </div>
  )
}

export default Home