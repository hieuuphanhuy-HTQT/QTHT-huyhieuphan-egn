import React from 'react';
import Card from '../components/Card';
import { postsData } from './mockData';

const ArticleList = () => {
  return (
    <div className="p-4">
      <h2 className="text-xs font-bold text-slate-500 mb-4 uppercase tracking-wider">Danh sách bài học</h2>
      <div className="space-y-4">
        {postsData.map((post) => (
          <Card 
            key={post.id}
            title={post.title}
            description={post.description}
            category={post.category}
            path={post.path} // TRUYỀN THÊM DÒNG NÀY
          />
        ))}
      </div>
    </div>
  );
};

export default ArticleList;