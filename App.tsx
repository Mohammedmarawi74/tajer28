
import React, { useState, useCallback } from 'react';
import { Download, ChevronRight, Eye, Settings2, Image as ImageIcon } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Canvas from './components/Canvas';
import { INITIAL_STATE } from './constants';
import { DesignState } from './types';
import { generateTransformationImage } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<DesignState>(INITIAL_STATE);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const handleGenerateImage = async (prompt: string) => {
    setIsGenerating(true);
    const imageUrl = await generateTransformationImage(prompt);
    if (imageUrl) {
      const newSlides = [...state.slides];
      newSlides[state.currentSlideIndex] = { ...newSlides[state.currentSlideIndex], image: imageUrl };
      setState(prev => ({ ...prev, slides: newSlides }));
    }
    setIsGenerating(false);
  };

  const handleExport = async () => {
    setIsExporting(true);
    // Dynamic import for html2canvas
    try {
      const html2canvas = (await import('html2canvas')).default;
      const element = document.getElementById('capture-area');
      if (element) {
        const canvas = await html2canvas(element, {
          scale: 3, // High resolution
          backgroundColor: null,
          logging: false,
          useCORS: true
        });
        const link = document.createElement('a');
        link.download = `al-tajer-carousel-slide-${state.currentSlideIndex + 1}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      }
    } catch (err) {
      console.error('Export failed', err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="app-container">
      {/* Top Navbar */}
      <header className="header">
        <div className="header-brand">
          <div className="brand-logo">
            <div className="brand-logo-icon">
              <div className="brand-logo-text">ت</div>
            </div>
            <div className="brand-title-wrapper">
              <h1 className="brand-title">التاجر الرقمي</h1>
              <span className="brand-subtitle">Al-Tajer Digital</span>
            </div>
          </div>

          <nav className="header-nav">
            <div className="nav-badge">
              <span>رؤية 2030</span>
            </div>
          </nav>
        </div>

        <div className="header-actions">
          <button className="btn-preview">
            <Eye size={16} />
            <span>معاينة</span>
          </button>
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="btn-export"
          >
            <Download size={16} />
            {isExporting ? 'جاري التصدير...' : 'تصدير الصور'}
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <div className="main-layout">
        {/* Editor (Canvas) - Added setState prop */}
        <Canvas state={state} setState={setState} />

        {/* Sidebar (Controls) */}
        <Sidebar
          state={state}
          setState={setState}
          onGenerateImage={handleGenerateImage}
          isGenerating={isGenerating}
        />
      </div>

      {/* Bottom Status Bar */}
      <footer className="footer">
        <div className="footer-info">
          <span>PROJECT: RADAR_V1</span>
          <span>THEME: {state.theme.toUpperCase()}</span>
        </div>
        <div className="footer-status">
          <div className="status-indicator">
             <div className="status-dot" />
             <span>AI READY</span>
          </div>
          <span>RESOLUTION: 3240x3240 (3X)</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
