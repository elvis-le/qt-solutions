
import { GoogleGenAI } from "@google/genai";
import { BusinessInfo, SEOResult } from "../types";

export const generateSEOContent = async (
  business: BusinessInfo,
  topic: string
): Promise<SEOResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  const systemInstruction = `Bạn là một chuyên gia Marketing và Chuyên gia SEO Google số 1 tại Việt Nam.
Nhiệm vụ: Viết bài Content chuẩn SEO chuyên sâu, giải quyết triệt để nỗi lo khách hàng.
Văn phong: Chuyên nghiệp, dễ hiểu, font Verdana, size 16px, line-height 1.5.

Thông tin doanh nghiệp:
- Ngành nghề: ${business.industry}
- Chuyên môn: ${business.specialty}
- Địa chỉ: ${business.address}
- Website: ${business.website}
- Facebook: ${business.facebook}
- Zalo: ${business.zalo}

YÊU CẦU TRÌNH BÀY HTML (BẮT BUỘC):
1. Tiêu đề chính H2 căn giữa: <h2 style="text-align: center;"><span style="color:#e74c3c;"><span style="font-size:18px;"><span style="line-height:1.5;"><span style="font-family:Verdana,Geneva,sans-serif;"><strong>[TIÊU ĐỀ]</strong></span></span></span></span></h2>
2. Toàn bộ văn bản P bọc trong: <p><span style="font-family:Verdana,Geneva,sans-serif;"><span style="line-height:1.5;"><span style="font-size:16px;">[NỘI DUNG]</span></span></span></p>
3. Blockquote: <blockquote style="background-color: #f0f8ff; border-left: 5px solid #1e90ff; margin: 20px 0; padding: 15px 20px; font-style: italic;">...</blockquote>
4. Các khung nổi bật: <div style="background-color: #f0f8ff; padding: 25px; border-left: 4px solid #1e90ff; margin: 30px 0; border-radius: 8px;">...</div>
5. Bảng so sánh Table: border="2" style="width:100%; border-collapse: collapse; margin: 25px 0;"
6. KHÔNG dùng bất kỳ ICON nào.

QUY TRÌNH KẾT THÚC BÀI VIẾT:
Sau khi viết xong nội dung bài viết, bạn PHẢI cung cấp phần Metadata chính xác theo định dạng sau ở cuối cùng:
---METADATA_START---
SEO Title: [Nội dung]
SEO Description: [Nội dung]
SEO Keywords: [Nội dung]
---METADATA_END---`;

  const prompt = `Viết bài Content chuẩn SEO Google cho chủ đề: [${topic}].

Yêu cầu cụ thể:
1. ĐỘ DÀI: Từ 2000 đến 2500 từ. Hãy viết cực kỳ chi tiết, phân tích sâu các khía cạnh để giải quyết nỗi lo của khách hàng.
2. CẤU TRÚC: Phải có mở đầu hấp dẫn, các mục H2, H3 (font Verdana, size 16-18px), bảng so sánh, và kết luận rõ ràng.
3. TIÊU CHÍ SEO: 
   - Bôi đen (thẻ strong) từ khóa chính.
   - Từ khóa xuất hiện ở đoạn đầu và phân bổ đều.
   - Sử dụng thẻ <a> giả định cho liên kết nội bộ.
   - Chèn thẻ <img alt="..." height="..." src="..." width="..." /> ở các vị trí hợp lý với chú thích ảnh căn giữa.
   - KHÔNG cần đưa URL/Slug vào bài viết.
4. HOÀN THIỆN: Đảm bảo bài viết được viết trọn vẹn từ đầu đến cuối, không được ngắt quãng giữa chừng.

Hãy bắt đầu bài viết ngay bằng thẻ <h2> tiêu đề căn giữa.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      systemInstruction,
      thinkingConfig: { thinkingBudget: 16000 },
      maxOutputTokens: 8192,
      temperature: 0.7
    },
  });

  const rawText = response.text || '';

  // Improved Robust Metadata Parsing
  const metaStartTag = "---METADATA_START---";
  const metaEndTag = "---METADATA_END---";
  
  let htmlPart = rawText;
  let metadata = {
    title: 'N/A',
    description: 'N/A',
    keywords: 'N/A'
  };

  if (rawText.includes(metaStartTag)) {
    const parts = rawText.split(metaStartTag);
    htmlPart = parts[0].trim();
    const metaContent = parts[1].split(metaEndTag)[0].trim();

    const titleMatch = metaContent.match(/SEO Title:\s*(.*)/i);
    const descMatch = metaContent.match(/SEO Description:\s*(.*)/i);
    const keyMatch = metaContent.match(/SEO Keywords:\s*(.*)/i);

    metadata = {
      title: titleMatch ? titleMatch[1].trim() : 'N/A',
      description: descMatch ? descMatch[1].trim() : 'N/A',
      keywords: keyMatch ? keyMatch[1].trim() : 'N/A'
    };
  } else {
    // Fallback search if tags missing but labels exist
    const titleMatch = rawText.match(/SEO Title:\s*(.*)/i);
    const descMatch = rawText.match(/SEO Description:\s*(.*)/i);
    const keyMatch = rawText.match(/SEO Keywords:\s*(.*)/i);

    if (titleMatch || descMatch || keyMatch) {
      htmlPart = rawText.split(/SEO Title:/i)[0].trim();
      metadata = {
        title: titleMatch ? titleMatch[1].trim() : 'N/A',
        description: descMatch ? descMatch[1].trim() : 'N/A',
        keywords: keyMatch ? keyMatch[1].trim() : 'N/A'
      };
    }
  }

  // Final cleanup of HTML
  htmlPart = htmlPart.replace(/^```html\n?/, '').replace(/\n?```$/, '').trim();

  return {
    htmlContent: htmlPart,
    metadata
  };
};
