
import { GoogleGenAI } from "@google/genai";
import { BusinessInfo, SEOResult } from "../types";

export const generateSEOContent = async (
  business: BusinessInfo,
  topic: string
): Promise<SEOResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  const systemInstruction = `Bạn là một chuyên gia Marketing và Chuyên gia SEO Google số 1.
Nhiệm vụ: Viết bài Content chuẩn SEO chuyên sâu, giải quyết nỗi lo khách hàng.
Văn phong: Dễ hiểu, gần gũi như một người kể chuyện chuyên nghiệp.

Thông tin doanh nghiệp:
- Ngành nghề: ${business.industry}
- Chuyên môn: ${business.specialty}
- Địa chỉ: ${business.address}
- Website: ${business.website}
- Facebook: ${business.facebook}
- Zalo: ${business.zalo}

YÊU CẦU ĐỊNH DẠNG HTML CỰC KỲ KHẮT KHE (Mẫu của bạn):
1. Tiêu đề chính H2 phải ở giữa: <h2 style="text-align: center;"><span style="color:#e74c3c;"><span style="font-size:18px;"><span style="line-height:1.5;"><span style="font-family:Verdana,Geneva,sans-serif;"><strong>[TIÊU ĐỀ]</strong></span></span></span></span></h2>
2. Nội dung văn bản P phải bọc trong: <p><span style="font-family:Verdana,Geneva,sans-serif;"><span style="line-height:1.5;"><span style="font-size:16px;">[NỘI DUNG]</span></span></span></p>
3. Sử dụng các thẻ <strong> cho các từ khóa quan trọng.
4. Blockquote phải có style: <blockquote style="background-color: #f0f8ff; border-left: 5px solid #1e90ff; margin: 20px 0; padding: 15px 20px; font-style: italic;">
5. Các div đặc biệt (lý do, lưu ý) dùng màu nền #f0f8ff và border #1e90ff.
6. Bảng so sánh Table phải có border="2" và style collapse.
7. KHÔNG dùng bất cứ ICON nào trong nội dung.
8. Font-family bắt buộc: Verdana, Geneva, sans-serif.
9. Sau bài viết HTML, gửi riêng Metadata SEO.`;

  const prompt = `Bạn hãy đóng vai một chuyên gia SEO giúp tôi viết bài Content chuẩn SEO Google cho chủ đề: [${topic}].

Yêu cầu nội dung bài viết đạt 14 tiêu chí sau:
1. Bôi đen (thẻ strong) Từ khóa tập trung.
2. Từ khóa chính nằm ngay đầu Tiêu đề SEO.
3. Tiêu đề SEO bài viết nên ngắn gọn (khoảng 70 ký tự).
4. Sử dụng từ khóa chính trong URL (Slug). Bôi đen URL ở dòng đầu nội dung.
5. URL ngắn gọn khoảng 21 ký tự.
6. Sử dụng từ khóa chính ở đoạn mở đầu nội dung.
7. Phân bổ từ khóa chính xuyên suốt bài viết.
8. NỘI DUNG PHẢI DÀI TRÊN 3000 TỪ (Rất quan trọng, hãy viết cực kỳ chi tiết).
9. Thêm liên kết nội bộ (giả định thẻ <a>) vào nội dung.
10. Sử dụng từ khóa chính trong các tiêu đề H2, H3, H4 (không ghi chữ H2, H3 ở đầu).
11. Chèn thẻ <p style="text-align:center"><img alt="..." height="..." src="..." width="..." /></p> kèm chú thích ảnh chuyên nghiệp ở các đoạn ngắt.
12. Các đoạn văn ngắn, súc tích để tối ưu UX.
13. Từ khóa chính lặp lại trong nội dung tối thiểu 6 lần.
14. Cuối bài có phần "Đoạn trích nổi bật" (Featured Snippet) súc tích.

Cấu trúc trình bày:
- Bắt đầu thẳng vào thẻ H2 tiêu đề (không chào hỏi).
- Trình bày giống hệt mẫu mã HTML tôi đã cung cấp (Dùng font Verdana, size 16px, line-height 1.5).
- Bài viết phải giải quyết được nỗi lo của khách hàng.

Cuối cùng hãy gửi riêng Metadata SEO:
SEO Title: [Nội dung]
SEO Description: [Nội dung]
SEO Keywords: [Nội dung]`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      systemInstruction,
      thinkingConfig: { thinkingBudget: 16000 },
      maxOutputTokens: 8192
    },
  });

  const rawText = response.text;

  // Split and parse metadata
  const metadataMatch = rawText.match(/SEO Title:([\s\S]*?)SEO Description:([\s\S]*?)SEO Keywords:([\s\S]*?)$/i);
  
  let htmlPart = rawText;
  let metadata = {
    title: 'N/A',
    description: 'N/A',
    keywords: 'N/A'
  };

  if (metadataMatch) {
    htmlPart = rawText.split(/SEO Title/i)[0].trim();
    // Clean up any remaining markdown backticks if AI included them
    htmlPart = htmlPart.replace(/^```html\n?/, '').replace(/\n?```$/, '');
    
    metadata = {
      title: metadataMatch[1].trim(),
      description: metadataMatch[2].trim(),
      keywords: metadataMatch[3].trim()
    };
  } else {
    // Fallback cleanup
    htmlPart = htmlPart.replace(/^```html\n?/, '').replace(/\n?```$/, '');
  }

  return {
    htmlContent: htmlPart,
    metadata
  };
};
