
export interface BusinessInfo {
  industry: string;
  specialty: string;
  address: string;
  website: string;
  facebook: string;
  zalo: string;
}

export interface SEOResult {
  htmlContent: string;
  metadata: {
    title: string;
    description: string;
    keywords: string;
  };
}

export enum AppStep {
  BUSINESS_INFO = 'BUSINESS_INFO',
  CONTENT_INPUT = 'CONTENT_INPUT',
  GENERATING = 'GENERATING',
  RESULT = 'RESULT'
}
