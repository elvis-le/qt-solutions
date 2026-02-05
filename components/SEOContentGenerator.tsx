
import React, { useState } from 'react';
import { BusinessInfo, SEOResult } from '../types';
import { generateSEOContent } from '../services/geminiService';

interface SEOContentGeneratorProps {
  businessInfo: BusinessInfo;
  onStart: () => void;
  onComplete: (result: SEOResult) => void;
}

const SEOContentGenerator: React.FC<SEOContentGeneratorProps> = ({ 
  businessInfo, 
  onStart,
  onComplete 
}) => {
  const [topic, setTopic] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      alert("Vui lòng nhập từ khóa hoặc tiêu đề bài viết.");
      return;
    }
    
    setError(null);
    onStart();

    try {
      const result = await generateSEOContent(businessInfo, topic);
      onComplete(result);
    } catch (err: any) {
      console.error(err);
      setError("Có lỗi xảy ra trong quá trình tạo nội dung. Vui lòng thử lại.");
      // If error occurs, we should technically provide a way to go back or retry
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
      <div className="mb-6">
        <div className="inline-flex items-center px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full mb-4">
          ✓ ĐÃ HỌC THÔNG TIN DOANH NGHIỆP
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Bước 2: Nhập Từ khóa / Tiêu đề</h2>
        <p className="text-gray-500 mt-2">AI sẽ dựa trên chuyên môn của bạn để viết bài Content chuẩn SEO dài 3000 từ.</p>
      </div>

      <div className="space-y-4">
        <div className="p-4 bg-gray-50 rounded-xl border border-dashed border-gray-300">
          <p className="text-xs text-gray-500 font-medium mb-1 uppercase tracking-wider">Tóm tắt hồ sơ:</p>
          <div className="text-sm text-gray-700">
            <span className="font-semibold">{businessInfo.industry}</span> - {businessInfo.specialty}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-700 block">Chủ đề chính bài viết <span className="text-red-500">*</span></label>
          <input 
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="VD: Cách độ màn hình Android cho Vinfast VF3 tiết kiệm nhất"
            className="w-full px-4 py-4 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none text-lg font-medium"
          />
        </div>

        {error && (
          <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100">
            {error}
          </div>
        )}

        <button 
          onClick={handleGenerate}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-5 rounded-xl shadow-xl shadow-blue-100 transition-all transform hover:-translate-y-1 flex items-center justify-center space-x-2"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <span>BẮT ĐẦU VIẾT BÀI 3000 TỪ (AI AUTO)</span>
        </button>
      </div>
    </div>
  );
};

export default SEOContentGenerator;
