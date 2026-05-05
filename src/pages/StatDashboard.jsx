import React from 'react';

const StatDashboard = () => {
  return (
    <div className="w-full max-w-5xl mx-auto animation-fade-in">
      <div className="mb-8 border-b border-slate-200 pb-5">
        <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Tổng quan Hệ thống</h2>
        <p className="text-slate-500 mt-2">Báo cáo số liệu tài liệu Vi mạch & AI hiện tại.</p>
      </div>

      {/* 4 Thẻ chỉ số tổng quát */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        
        {/* Thẻ 1 */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-500 uppercase">Tổng bài viết</h3>
            <svg className="w-8 h-8 text-blue-500 bg-blue-50 p-1.5 rounded-lg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <p className="text-3xl font-bold text-slate-800 mt-4">24</p>
        </div>

        {/* Thẻ 2 */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-500 uppercase">Chủ đề</h3>
            <svg className="w-8 h-8 text-indigo-500 bg-indigo-50 p-1.5 rounded-lg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
          </div>
          <p className="text-3xl font-bold text-slate-800 mt-4">6</p>
        </div>

        {/* Thẻ 3 */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-500 uppercase">Lượt đọc</h3>
            <svg className="w-8 h-8 text-emerald-500 bg-emerald-50 p-1.5 rounded-lg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </div>
          <p className="text-3xl font-bold text-slate-800 mt-4">12.540</p>
        </div>

        {/* Thẻ 4 */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-500 uppercase">Người đóng góp</h3>
            <svg className="w-8 h-8 text-orange-500 bg-orange-50 p-1.5 rounded-lg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <p className="text-3xl font-bold text-slate-800 mt-4">1</p>
        </div>

      </div>

      {/* Khu vực Biểu đồ/Phân tích chi tiết */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Phân bổ bài viết */}
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-6 border-b pb-3">Phân bổ theo Chủ đề</h3>
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-sm font-medium text-slate-700 mb-1">
                <span>Semiconductor IC Design</span>
                <span>12 bài (50%)</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5">
                <div className="bg-blue-600 h-2.5 rounded-full w-1/2"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm font-medium text-slate-700 mb-1">
                <span>AI Hardware Accelerator</span>
                <span>8 bài (33%)</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5">
                <div className="bg-indigo-500 h-2.5 rounded-full w-1/3"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm font-medium text-slate-700 mb-1">
                <span>EDA Tools</span>
                <span>4 bài (17%)</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5">
                <div className="bg-emerald-500 h-2.5 rounded-full w-1/6"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Lịch sử cập nhật */}
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-6 border-b pb-3">Hoạt động gần đây</h3>
          <ul className="space-y-4">
            <li className="flex items-start">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100 text-green-600 mt-0.5 mr-3">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-800">Cập nhật tài liệu</p>
                <p className="text-xs text-slate-500 mt-0.5">Ứng dụng AI trong tự động hóa thiết kế điện tử (EDA)</p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 mt-0.5 mr-3">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-800">Thêm tài liệu mới</p>
                <p className="text-xs text-slate-500 mt-0.5">Tổng quan về thiết kế vi mạch IC</p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-100 text-purple-600 mt-0.5 mr-3">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-800">Tạo danh mục</p>
                <p className="text-xs text-slate-500 mt-0.5">Khởi tạo thư mục AI Hardware</p>
              </div>
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
};

export default StatDashboard;