
import { SlideLayout, DesignState } from './types';

export const INITIAL_STATE: DesignState = {
  slides: [
    {
      id: '1',
      title: 'الركائز الاستراتيجية للتحول الرقمي',
      subtitle: 'تكنولوجيا المستقبل بين يديك',
      description: 'نحن نساعدك على تحويل أعمالك التقليدية إلى مؤسسة رقمية ذكية تنافس عالمياً.',
      layout: SlideLayout.MAIN,
      buttonText: 'ابدأ رحلتك'
    },
    {
      id: '2',
      title: 'من التخمين إلى القرار الذكي',
      subtitle: 'دقة تصل إلى 99.9%',
      description: 'نظام رادار ذكي يحلل آلاف الفرص الاستثمارية باستخدام الذكاء الاصطناعي.',
      layout: SlideLayout.FEATURES,
    },
    {
      id: '3',
      title: 'رؤى قابلة للقياس',
      subtitle: 'نمو مستمر ونتائج ملموسة',
      description: 'تابع أداءك واستثماراتك من خلال لوحات بيانات تفاعلية وتقارير شاملة.',
      layout: SlideLayout.FEATURES,
    },
    {
      id: '4',
      title: 'رحلة التحول في 3 خطوات',
      subtitle: 'بسيطة، سريعة، وفعالة',
      description: 'ابدأ بتحليل بياناتك، ثم توليد الرؤى، وأخيراً اتخاذ القرار المدعوم بالأرقام.',
      layout: SlideLayout.FEATURES,
    }
  ],
  currentSlideIndex: 0,
  customCSS: '',
  theme: 'al-tajer'
};

export const THEMES = {
  'al-tajer': {
    name: 'التاجر الرقمي',
    primary: '#2563EB',
    bg: '#FFFFFF',
    text: '#0F172A',
    accent: '#4B5563',
    gradient: 'linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)',
    secondary: '#F8FAFC'
  },
  emerald: {
    name: 'زمرد',
    primary: '#10b981',
    bg: '#000000',
    text: '#ffffff',
    accent: '#059669',
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
  },
  midnight: {
    name: 'منتصف الليل',
    primary: '#6366f1',
    bg: '#0f0f1a',
    text: '#f8fafc',
    accent: '#4f46e5',
    gradient: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)'
  },
  sunset: {
    name: 'غروب الشمس',
    primary: '#f97316',
    bg: '#1a0f0a',
    text: '#fff7ed',
    accent: '#ea580c',
    gradient: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)'
  },
  rose: {
    name: 'الورد',
    primary: '#ec4899',
    bg: '#1a0f1a',
    text: '#fdf2f8',
    accent: '#db2777',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)'
  },
  cyan: {
    name: 'السماوي',
    primary: '#06b6d4',
    bg: '#0a1a1f',
    text: '#ecfeff',
    accent: '#0891b2',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)'
  },
  amber: {
    name: 'العنبر',
    primary: '#f59e0b',
    bg: '#1a150a',
    text: '#fffbeb',
    accent: '#d97706',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
  },
  forest: {
    name: 'الغابة',
    primary: '#22c55e',
    bg: '#0a1a0f',
    text: '#f0fdf4',
    accent: '#16a34a',
    gradient: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)'
  },
  crimson: {
    name: 'القرمزي',
    primary: '#dc2626',
    bg: '#1a0a0a',
    text: '#fef2f2',
    accent: '#b91c1c',
    gradient: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)'
  },
  royal: {
    name: 'الملكي',
    primary: '#7c3aed',
    bg: '#120a1a',
    text: '#faf5ff',
    accent: '#6d28d9',
    gradient: 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)'
  },
  arctic: {
    name: 'القطب الشمالي',
    primary: '#0ea5e9',
    bg: '#0a151a',
    text: '#f0f9ff',
    accent: '#0284c7',
    gradient: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)'
  },
  magma: {
    name: 'الحمم',
    primary: '#ef4444',
    bg: '#1a0a0f',
    text: '#fef2f2',
    accent: '#dc2626',
    gradient: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
  },
  nebula: {
    name: 'السديم',
    primary: '#a855f7',
    bg: '#0f0a1a',
    text: '#faf5ff',
    accent: '#9333ea',
    gradient: 'linear-gradient(135deg, #a855f7 0%, #9333ea 100%)'
  },
  gold: {
    name: 'الذهبي',
    primary: '#fbbf24',
    bg: '#1c1917',
    text: '#fff7ed',
    accent: '#d97706',
    gradient: 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)'
  },
  silver: {
    name: 'الفضي',
    primary: '#94a3b8',
    bg: '#0f172a',
    text: '#f1f5f9',
    accent: '#64748b',
    gradient: 'linear-gradient(135deg, #94a3b8 0%, #64748b 100%)'
  },
  minimal: {
    name: 'بسيط',
    primary: '#ffffff',
    bg: '#0a0a0a',
    text: '#f3f4f6',
    accent: '#4b5563',
    gradient: 'linear-gradient(135deg, #ffffff 0%, #d1d5db 100%)'
  }
};
