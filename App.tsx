
import React, { useState } from 'react';
import { BusinessInfo, SEOResult, AppStep } from './types';
import Header from './components/Header';
import BusinessForm from './components/BusinessForm';
import SEOContentGenerator from './components/SEOContentGenerator';
import ResultDisplay from './components/ResultDisplay';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.BUSINESS_INFO);
  const [businessInfo, setBusinessInfo] = useState<BusinessInfo | null>(null);
  const [result, setResult] = useState<SEOResult | null>(null);

  const handleBusinessSubmit = (info: BusinessInfo) => {
    setBusinessInfo(info);
    setStep(AppStep.CONTENT_INPUT);
  };

  const handleGenerationStart = () => {
    setStep(AppStep.GENERATING);
  };

  const handleGenerationComplete = (seoResult: SEOResult) => {
    setResult(seoResult);
    setStep(AppStep.RESULT);
  };

  const reset = () => {
    setStep(AppStep.BUSINESS_INFO);
    setResult(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8 max-w-4xl">
        {step === AppStep.BUSINESS_INFO && (
          <BusinessForm onSubmit={handleBusinessSubmit} />
        )}

        {step === AppStep.CONTENT_INPUT && businessInfo && (
          <SEOContentGenerator 
            businessInfo={businessInfo} 
            onStart={handleGenerationStart}
            onComplete={handleGenerationComplete} 
          />
        )}

        {step === AppStep.GENERATING && (
          <div className="flex flex-col items-center justify-center py-20 space-y-6">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-800">AI đang nghiên cứu và viết bài...</h2>
              <p className="text-gray-500 mt-2 italic">Quá trình này có thể mất khoảng 1 phút vì AI đang tạo ra nội dung chuyên sâu 2000-2500 từ.</p>
              <div className="mt-8 space-y-2 max-w-md mx-auto">
                <p className="text-sm text-blue-600 animate-pulse">✓ Đang phân tích hồ sơ doanh nghiệp...</p>
                <p className="text-sm text-blue-600 animate-pulse delay-700">✓ Đang thiết lập cấu trúc HTML chuẩn chuyên gia...</p>
                <p className="text-sm text-blue-600 animate-pulse delay-1000">✓ Đang tối ưu hóa 14 tiêu chí Google Search...</p>
              </div>
            </div>
          </div>
        )}

        {step === AppStep.RESULT && result && (
          <ResultDisplay result={result} onReset={reset} />
        )}
      </main>

      <footer className="bg-white border-t py-6 text-center text-gray-400 text-sm">
        <p>© 2025 QT Solutions - Bột Nguyễn - Hỗ trợ chăm sóc Website bằng AI</p>
      </footer>
    </div>
  );
};

export default App;
