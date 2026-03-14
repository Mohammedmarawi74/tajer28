
import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DesignState, SlideLayout } from '../types';
import { THEMES } from '../constants';

interface CanvasProps {
  state: DesignState;
  // Added setState prop to fix "Cannot find name 'setState'" error
  setState: React.Dispatch<React.SetStateAction<DesignState>>;
}

const Canvas: React.FC<CanvasProps> = ({ state, setState }) => {
  const currentSlide = state.slides[state.currentSlideIndex];
  const theme = THEMES[state.theme];
  const canvasRef = useRef<HTMLDivElement>(null);

  // Apply custom CSS
  useEffect(() => {
    const styleTagId = 'custom-design-css';
    let styleTag = document.getElementById(styleTagId) as HTMLStyleElement;
    if (!styleTag) {
      styleTag = document.createElement('style');
      styleTag.id = styleTagId;
      document.head.appendChild(styleTag);
    }
    styleTag.innerHTML = state.customCSS;
  }, [state.customCSS]);

  return (
    <div className="canvas-wrapper">
      <div
        id="capture-area"
        ref={canvasRef}
        className="canvas-container"
        style={{
          backgroundColor: theme.bg,
          border: `1px solid ${theme.primary}20`
        }}
      >
        {/* Design Elements */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="canvas-slide"
          >
            {/* Background Image / Transformation Scene */}
            {currentSlide.image && (
              <motion.img
                key={`img-${currentSlide.id}`}
                src={currentSlide.image}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 0.4, scale: 1 }}
                className="canvas-background-image"
              />
            )}

            {/* UI Fragments / Abstract Overlay */}
            <div className="canvas-overlay">
              <div className="overlay-gradient-corner overlay-gradient-corner--top-right" style={{ backgroundColor: `${theme.primary}08` }} />
              <div className="overlay-gradient-corner overlay-gradient-corner--bottom-left" style={{ backgroundColor: `${theme.primary}08` }} />
            </div>

            {/* Logo / Header */}
            <div className="canvas-header">
              {state.logo ? (
                <img src={state.logo} alt="Logo" className="canvas-logo" />
              ) : (
                <div className="canvas-logo-placeholder">
                  <div className="canvas-logo-icon" style={{ background: theme.gradient }}>
                    <div className="canvas-logo-text-inner" style={{ color: '#fff', transform: 'rotate(0deg)', fontSize: '24px', fontWeight: 800 }}>ت</div>
                  </div>
                  <span className="canvas-logo-text" style={{ color: theme.text, fontSize: '20px' }}>التاجر الرقمي</span>
                </div>
              )}
              <div className="canvas-badge" style={{ backgroundColor: theme.primary, color: '#fff' }}>
                رؤية 2030
              </div>
            </div>

            {/* Main Content */}
            <div className="canvas-content">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <h1
                  className="canvas-title"
                  style={{ color: theme.text, fontFamily: "'Cairo', sans-serif" }}
                >
                  {currentSlide.title}
                </h1>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                <p className="canvas-subtitle" style={{ color: theme.primary, fontFamily: "'Cairo', sans-serif" }}>
                  {currentSlide.subtitle}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                <p className="canvas-description" style={{ color: theme.accent, fontFamily: "'Tajawal', sans-serif" }}>
                  {currentSlide.description}
                </p>
              </motion.div>

              {(currentSlide.layout === SlideLayout.MAIN || currentSlide.layout === SlideLayout.FEATURES) && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="canvas-cta-section"
                >
                  {currentSlide.buttonText && (
                    <button className="canvas-pill-button" style={{ background: theme.primary }}>
                      {currentSlide.buttonText}
                    </button>
                  )}
                  
                  <div className="social-proof-wrapper">
                    <div className="social-proof-avatars rtl-space-x-reverse">
                      {[1,2,3].map(i => (
                        <div key={i} className="social-proof-avatar-placeholder" style={{ background: theme.primary + (i*20).toString(16) }}>
                           {i === 1 ? 'أ' : i === 2 ? 'م' : 'س'}
                        </div>
                      ))}
                    </div>
                    <span className="social-proof-text" style={{ color: '#10B981', fontWeight: 700 }}>يثق بنا أكثر من 10,000 مستخدم</span>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Footer / Pagination */}
            <div className="canvas-pagination">
               <div className="pagination-dots">
                 {state.slides.map((_, idx) => (
                   <div
                    key={idx}
                    className={`pagination-dot ${idx === state.currentSlideIndex ? 'pagination-dot--active' : 'pagination-dot--inactive'}`}
                    style={{ backgroundColor: idx === state.currentSlideIndex ? theme.primary : '#E2E8F0' }}
                   />
                 ))}
               </div>
            </div>

            {/* Bottom Footer Bar */}
            <div className="canvas-footer-bar" style={{ borderTop: `1px solid ${theme.primary}20`, background: 'transparent' }}>
              <div className="footer-text-right" style={{ color: theme.accent }}>التاجر الرقمي</div>
              <div className="footer-text-left" style={{ color: theme.primary }}>al-tajer.digital</div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide Navigator (Bottom) */}
      <div className="slide-navigator">
        {state.slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => setState(prev => ({ ...prev, currentSlideIndex: index }))}
            className={`slide-thumbnail ${index === state.currentSlideIndex ? 'slide-thumbnail--active' : ''}`}
          >
            {slide.image && <img src={slide.image} className="slide-thumbnail-image" />}
            <div className="slide-thumbnail-number">
              {index + 1}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Canvas;
