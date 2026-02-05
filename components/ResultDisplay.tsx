
import React, { useState } from 'react';
import { SEOResult } from '../types';

interface ResultDisplayProps {
  result: SEOResult;
  onReset: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, onReset }) => {
  const [activeTab, setActiveTab] = useState<'preview' | 'html' | 'metadata'>('preview');
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="border-b px-4 py-2 bg-gray-50 flex flex-wrap gap-2">
          <button 
            onClick={() => setActiveTab('preview')}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${activeTab === 'preview' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Xem trước
          </button>
          <button 
            onClick={() => setActiveTab('html')}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${activeTab === 'html' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Mã HTML
          </button>
          <button 
            onClick={() => setActiveTab('metadata')}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${activeTab === 'metadata' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            SEO Metadata
          </button>
          
          <div className="ml-auto flex items-center">
             <button 
              onClick={() => handleCopy(activeTab === 'html' ? result.htmlContent : (activeTab === 'metadata' ? JSON.stringify(result.metadata, null, 2) : result.htmlContent))}
              className="flex items-center space-x-1 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold hover:bg-blue-100 transition-all"
            >
              {copied ? '✓ Đã chép' : '⧉ Sao chép'}
            </button>
          </div>
        </div>

        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {activeTab === 'preview' && (
            <div 
              className="prose max-w-none prose-blue" 
              dangerouslySetInnerHTML={{ __html: result.htmlContent }} 
            />
          )}

          {activeTab === 'html' && (
            <pre className="bg-gray-900 text-gray-100 p-6 rounded-xl text-sm font-mono whitespace-pre-wrap break-all">
              {result.htmlContent}
            </pre>
          )}

          {activeTab === 'metadata' && (
            <div className="space-y-6">
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                <h3 className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-2">SEO Title</h3>
                <p className="text-gray-800 font-semibold text-lg">{result.metadata.title}</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                <h3 className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-2">SEO Description</h3>
                <p className="text-gray-700 leading-relaxed">{result.metadata.description}</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                <h3 className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-2">SEO Keywords</h3>
                <p className="text-gray-700">{result.metadata.keywords}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-between items-center">
        <button 
          onClick={onReset}
          className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold rounded-xl transition-all"
        >
          ← Viết bài mới
        </button>
        <p className="text-sm text-gray-400 italic">Lưu ý: Bạn có thể copy mã HTML dán trực tiếp vào trình soạn thảo bài viết của Website.</p>
      </div>
    </div>
  );
};

export default ResultDisplay;
