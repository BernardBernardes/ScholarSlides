export type SlideType = 'title' | 'agenda' | 'divider' | 'content_image' | 'chart' | 'thank_you';

export interface ChartDataPoint {
  name: string;
  value: number;
  [key: string]: string | number;
}

export interface Slide {
  id: string;
  type: SlideType;
  title: string;
  subtitle?: string;
  body?: string; // Rich text or markdown simplified
  imageSrc?: string;
  listItems?: string[]; // For agenda or bullet points
  chartData?: ChartDataPoint[]; // For chart slides
  chartConfig?: {
    type: 'line' | 'bar' | 'area';
    xAxisKey: string;
    dataKey: string;
    color: string;
  };
  metadata?: {
    presenterName?: string;
    department?: string;
    date?: string;
    slideNumber?: number;
    totalSlides?: number;
    email?: string;
    linkedin?: string;
    lattes?: string;
  };
}

export interface Presentation {
  title: string;
  slides: Slide[];
}
