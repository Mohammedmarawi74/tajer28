
export enum SlideLayout {
  MAIN = 'MAIN',
  FEATURES = 'FEATURES',
  PRICING = 'PRICING',
  CHART = 'CHART',
  STEPS = 'STEPS'
}

export interface Slide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  layout: SlideLayout;
  buttonText?: string;
  dataPoints?: { label: string; value: number }[];
}

export interface DesignState {
  slides: Slide[];
  currentSlideIndex: number;
  logo?: string;
  customCSS: string;
  theme: 'al-tajer' | 'emerald' | 'midnight' | 'sunset' | 'rose' | 'cyan' | 'amber' | 'forest' | 'crimson' | 'royal' | 'arctic' | 'magma' | 'nebula' | 'gold' | 'silver' | 'minimal';
}
