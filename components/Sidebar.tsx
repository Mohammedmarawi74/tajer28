
import React, { useState } from 'react';
import {
  Layout,
  Type,
  Image as ImageIcon,
  Palette,
  Code,
  Plus,
  Trash2,
  ArrowRight,
  Sparkles,
  Upload,
  X
} from 'lucide-react';
import { Slide, SlideLayout, DesignState } from '../types';
import { THEMES } from '../constants';

const AVAILABLE_LOGOS = [
  { id: 'logo-1', src: '/logooo/logo-1.png', name: 'شعار 1' },
  { id: 'logo-2', src: '/logooo/logo-2.png', name: 'شعار 2' },
  { id: 'logo-3', src: '/logooo/logo-3.png', name: 'شعار 3' },
  { id: 'logo-4', src: '/logooo/logo-4.png', name: 'شعار 4' }
];

interface SidebarProps {
  state: DesignState;
  setState: React.Dispatch<React.SetStateAction<DesignState>>;
  onGenerateImage: (prompt: string) => void;
  isGenerating: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ state, setState, onGenerateImage, isGenerating }) => {
  const [activeTab, setActiveTab] = useState<'content' | 'css' | 'theme'>('content');
  const currentSlide = state.slides[state.currentSlideIndex];

  const updateSlide = (updates: Partial<Slide>) => {
    const newSlides = [...state.slides];
    newSlides[state.currentSlideIndex] = { ...currentSlide, ...updates };
    setState(prev => ({ ...prev, slides: newSlides }));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setState(prev => ({ ...prev, logo: event.target?.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const addSlide = () => {
    const newSlide: Slide = {
      id: Math.random().toString(36).substr(2, 9),
      title: 'عنوان جديد',
      subtitle: 'وصف فرعي',
      description: 'أدخل تفاصيل الشريحة هنا',
      layout: SlideLayout.MAIN
    };
    setState(prev => ({ 
      ...prev, 
      slides: [...prev.slides, newSlide],
      currentSlideIndex: prev.slides.length
    }));
  };

  return (
    <div className="sidebar">
      {/* Tabs */}
      <div className="sidebar-tabs">
        <button
          onClick={() => setActiveTab('content')}
          className={`sidebar-tab ${activeTab === 'content' ? 'sidebar-tab--active' : ''}`}
        >
          <div className="sidebar-tab-icon-wrapper">
            <Layout size={18} />
            <span>المحتوى</span>
          </div>
        </button>
        <button
          onClick={() => setActiveTab('theme')}
          className={`sidebar-tab ${activeTab === 'theme' ? 'sidebar-tab--active' : ''}`}
        >
          <div className="sidebar-tab-icon-wrapper">
            <Palette size={18} />
            <span>الثيمات</span>
          </div>
        </button>
        <button
          onClick={() => setActiveTab('css')}
          className={`sidebar-tab ${activeTab === 'css' ? 'sidebar-tab--active' : ''}`}
        >
          <div className="sidebar-tab-icon-wrapper">
            <Code size={18} />
            <span>CSS</span>
          </div>
        </button>
      </div>

      <div className="sidebar-content">
        {activeTab === 'content' && (
          <div className="animate-fade-in">
            {/* Layout Picker */}
            <div className="sidebar-section">
              <label className="sidebar-label">تخطيط الشريحة</label>
              <div className="layout-picker">
                {Object.values(SlideLayout).map(layout => (
                  <button
                    key={layout}
                    onClick={() => updateSlide({ layout })}
                    className={`layout-option ${currentSlide.layout === layout ? 'layout-option--active' : ''}`}
                  >
                    {layout}
                  </button>
                ))}
              </div>
            </div>

            {/* Content Form */}
            <div className="sidebar-section">
              <div className="form-group">
                <label className="sidebar-label">العنوان الرئيسي</label>
                <textarea
                  value={currentSlide.title}
                  onChange={(e) => updateSlide({ title: e.target.value })}
                  className="form-textarea"
                />
              </div>
              <div className="form-group">
                <label className="sidebar-label">العنوان الفرعي</label>
                <input
                  value={currentSlide.subtitle}
                  onChange={(e) => updateSlide({ subtitle: e.target.value })}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label className="sidebar-label">الوصف</label>
                <textarea
                  value={currentSlide.description}
                  onChange={(e) => updateSlide({ description: e.target.value })}
                  className="form-textarea"
                />
              </div>
            </div>

            {/* AI Generator */}
            <div className="ai-generator-section sidebar-section">
               <label className="sidebar-label">توليد صورة بالذكاء الاصطناعي</label>
               <button
                  disabled={isGenerating}
                  onClick={() => onGenerateImage(currentSlide.title)}
                  className="btn-ai-generate"
               >
                 <Sparkles size={16} />
                 {isGenerating ? 'جاري التوليد...' : 'توليد مشهد تحولي'}
               </button>
            </div>

            {/* Image Upload */}
            <div className="sidebar-section">
              <label className="sidebar-label">رفع صورة مخصصة</label>
              <div className="upload-area">
                <label className="upload-label">
                  <Upload size={20} className="upload-icon" />
                  <span className="upload-text">اسحب أو انقر للرفع</span>
                  <input type="file" className="hidden" accept="image/*" onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (ev) => updateSlide({ image: ev.target?.result as string });
                      reader.readAsDataURL(file);
                    }
                  }} />
                </label>
              </div>
            </div>

            {/* Logo Settings */}
            <div className="sidebar-section">
              <label className="sidebar-label">شعار المنصة (Logo)</label>
              
              {/* Current Logo Preview */}
              {state.logo && (
                <div className="current-logo-preview">
                  <img src={state.logo} alt="Current Logo" className="current-logo-image" />
                  <button
                    onClick={() => setState(prev => ({ ...prev, logo: '' }))}
                    className="btn-remove-logo"
                    title="إزالة الشعار"
                  >
                    <X size={14} />
                  </button>
                </div>
              )}

              {/* Predefined Logos */}
              <div className="predefined-logos-section">
                <span className="predefined-logos-label">اختر من الشعارات المتاحة:</span>
                <div className="predefined-logos-grid">
                  {AVAILABLE_LOGOS.map((logoOption) => (
                    <button
                      key={logoOption.id}
                      onClick={() => setState(prev => ({ ...prev, logo: logoOption.src }))}
                      className={`predefined-logo-btn ${state.logo === logoOption.src ? 'predefined-logo-btn--active' : ''}`}
                      title={logoOption.name}
                    >
                      <img src={logoOption.src} alt={logoOption.name} className="predefined-logo-image" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Logo Upload */}
              <div className="custom-logo-upload">
                <span className="custom-logo-label">أو رفع شعار مخصص:</span>
                <input type="file" className="hidden" id="logo-upload" onChange={handleLogoUpload} />
                <button
                  onClick={() => document.getElementById('logo-upload')?.click()}
                  className="btn-logo-change"
                >
                  <ImageIcon size={14} />
                  رفع شعار من الجهاز
                </button>
              </div>
            </div>

            {/* Slides Manager */}
            <div className="slides-manager sidebar-section">
               <button
                onClick={addSlide}
                className="btn-add-slide"
               >
                 <Plus size={14} />
                 إضافة شريحة جديدة
               </button>
            </div>
          </div>
        )}

        {activeTab === 'theme' && (
          <div className="animate-fade-in">
            <label className="sidebar-label">اختر السمة</label>
            <div className="theme-picker">
              {(Object.keys(THEMES) as Array<keyof typeof THEMES>).map(themeKey => (
                <button
                  key={themeKey}
                  onClick={() => setState(prev => ({ ...prev, theme: themeKey }))}
                  className={`theme-option ${state.theme === themeKey ? 'theme-option--active' : ''}`}
                >
                  <div className="theme-color-preview" style={{ background: THEMES[themeKey].gradient }} />
                  <span className="theme-name">{THEMES[themeKey].name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'css' && (
          <div className="animate-fade-in">
            <label className="css-editor-label">محرر CSS المخصص</label>
            <p className="css-editor-hint">يمكنك إضافة أنماط مخصصة للتحكم في مظهر الكانفاس.</p>
            <textarea
              value={state.customCSS}
              onChange={(e) => setState(prev => ({ ...prev, customCSS: e.target.value }))}
              placeholder=".canvas-title { color: gold; }"
              className="css-editor-textarea"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
