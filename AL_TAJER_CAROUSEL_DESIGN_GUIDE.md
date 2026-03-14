# Al-Tajer Digital - Modern Carousel Design Guide

## 🎨 Design System Overview

This guide transforms your existing "Radar Al-Mustathmir" carousel into the modern, premium UI/UX of **Al-Tajer Digital** platform.

---

## 1. Color Palette

### Primary Colors
| Usage | Color | Hex Code |
|-------|-------|----------|
| **Background** | White | `#FFFFFF` |
| **Background Alt** | Light Gray | `#F8FAFC` |
| **Accent** | Electric Blue | `#2563EB` |
| **Headlines** | Charcoal Black | `#0F172A` |
| **Body Text** | Dark Gray | `#4B5563` |

### Secondary Colors (Tags & Highlights)
| Usage | Color | Hex Code |
|-------|-------|----------|
| **Success/Tags** | Mint Green | `#10B981` |
| **Premium/Features** | Soft Purple | `#A855F7` |
| **Alerts/Important** | Warm Orange | `#F97316` |
| **Info** | Sky Blue | `#0EA5E9` |

### Gradients (Subtle Background Elements)
```
Gradient 1 (Hero): linear-gradient(135deg, #F8FAFC 0%, #FFFFFF 100%)
Gradient 2 (Accent): linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)
Gradient 3 (Mint): linear-gradient(135deg, #10B981 0%, #059669 100%)
```

---

## 2. Typography

### Font Family (Arabic)
**Primary:** `Cairo`, `Tajawal`, or `Almarai` (Google Fonts)

### Hierarchy
| Element | Font | Weight | Size | Color |
|---------|------|--------|------|-------|
| **Main Headline** | Cairo Bold | 700 | 48-56px | #0F172A |
| **Subtitle** | Cairo SemiBold | 600 | 24-28px | #2563EB |
| **Body Text** | Tajawal Regular | 400 | 16-18px | #4B5563 |
| **Tags/Labels** | Almarai Medium | 500 | 12-14px | #FFFFFF (on colored bg) |
| **Footer/Meta** | Tajawal Light | 300 | 11-12px | #94A3B8 |

### Line Spacing
- **Headlines:** 1.2 - 1.3
- **Body Text:** 1.6 - 1.8
- **Tags:** 1.4

---

## 3. UI Elements

### Cards & Containers
```
Border Radius: 25-35px
Background: #FFFFFF
Shadow: 0 4px 24px rgba(15, 23, 42, 0.06)
Border: 1px solid rgba(37, 99, 235, 0.08)
Padding: 32-48px
```

### Buttons (Pill-Shaped)
```
Border Radius: 9999px (Pill)
Padding: 14px 32px
Font: Cairo Bold, 16px
Background: #2563EB
Color: #FFFFFF
Shadow: 0 4px 16px rgba(37, 99, 235, 0.24)
Hover Shadow: 0 8px 24px rgba(37, 99, 235, 0.32)
```

**Secondary Button:**
```
Background: #F8FAFC
Color: #2563EB
Border: 2px solid #2563EB
```

### Tags & Badges
```
Border Radius: 9999px (Pill)
Padding: 6px 16px
Font: Almarai Medium, 12px
Background: Variable (Mint/Purple/Orange)
Color: #FFFFFF
```

### Icons
- **Style:** Minimalist line icons (1.5px stroke)
- **Color:** #4B5563 or match section accent
- **Size:** 24-32px

---

## 4. Layout & Spacing

### Grid System
- **Columns:** 12-column grid
- **Margins:** 48-64px (desktop), 24-32px (mobile)
- **Gutters:** 24px

### White Space
- **Section Padding:** 64-96px vertical
- **Card Gaps:** 32px
- **Element Spacing:** 16-24px

### Content Alignment
- **Text:** Right-aligned (RTL)
- **Cards:** Centered with generous margins
- **Images:** Full-bleed or contained with rounded corners

---

## 5. Slide-by-Slide Modernization

### Slide 1: Hero / Main
**Current Content:**
- Title: الركائز الاستراتيجية للتحول الرقمي
- Subtitle: تحليل البيانات والنمو الاقتصادي
- Description: حوّل البيانات المعقدة إلى رؤية واضحة خلال دقائق

**Modern Design:**
```
┌────────────────────────────────────────────┐
│  [Logo: Al-Tajer Digital]        [Tag: 2030]│
│                                            │
│     ┌──────────────────────────────┐      │
│     │   [Soft Gradient Background]  │      │
│     │                              │      │
│     │   الركائز الاستراتيجية       │      │
│     │   للتحول الرقمي              │      │
│     │   ──────────────────         │      │
│     │                              │      │
│     │   تحليل البيانات والنمو      │      │
│     │   الاقتصادي                  │      │
│     │                              │      │
│     │   حوّل البيانات المعقدة      │      │
│     │   إلى رؤية واضحة خلال دقائق │      │
│     │                              │      │
│     │   [ابدأ الآن] (Pill Button)  │      │
│     │                              │      │
│     │   [👤👤👤] يثق بنا +10,000    │      │
│     └──────────────────────────────┘      │
│                                            │
│         ●────○────○────○                  │
└────────────────────────────────────────────┘
```

**Design Specs:**
- **Card Background:** White with soft shadow
- **Title:** Cairo Bold, 52px, #0F172A
- **Subtitle:** Cairo SemiBold, 26px, #2563EB
- **Description:** Tajawal Regular, 17px, #4B5563
- **Button:** Electric Blue pill (#2563EB)
- **Social Proof:** 3 avatar circles + text in Mint Green
- **Pagination:** Active dot (32px, #2563EB), inactive dots (8px, #E2E8F0)

---

### Slide 2: Features / Intelligence
**Current Content:**
- Title: من التخمين إلى القرار الذكي
- Subtitle: دقة تصل إلى 99%
- Description: نظام رادار ذكي يحلل آلاف الفرص الاستثمارية

**Modern Design:**
```
┌────────────────────────────────────────────┐
│  [Logo]                           [Tag: AI]│
│                                            │
│  ┌────────────┐    ┌─────────────────────┐ │
│  │            │    │  من التخمين إلى     │ │
│  │  [Radar    │    │  القرار الذكي       │ │
│  │   Icon/    │    │  ───────────────    │ │
│  │   Visual]  │    │                     │ │
│  │            │    │  دقة تصل إلى 99%    │ │
│  │   📊🎯     │    │                     │ │
│  │            │    │  نظام رادار ذكي     │ │
│  │            │    │  يحلل آلاف الفرص    │ │
│  │            │    │  الاستثمارية        │ │
│  └────────────┘    │                     │ │
│                    │  [99%] [AI] [📈]    │ │
│                    └─────────────────────┘ │
│                                            │
│         ●────●────○────○                  │
└────────────────────────────────────────────┘
```

**Design Specs:**
- **Layout:** Split (50/50 or 40/60)
- **Left Card:** Feature illustration with Soft Purple gradient background
- **Tags:** Pill-shaped badges (Mint, Purple, Orange)
- **Stats Highlight:** Large "99%" in Electric Blue, Cairo Bold, 64px

---

### Slide 3: Pricing / Plans (If applicable)
**Modern Design:**
```
┌────────────────────────────────────────────┐
│  [Logo]                        [Tag: خطط] │
│                                            │
│     ┌──────────────────────────────┐      │
│     │   خطط تناسب احتياجاتك       │      │
│     │   ─────────────────────      │      │
│     │                              │      │
│     │  ┌──────┐ ┌──────┐ ┌──────┐ │      │
│     │  │Basic │ │Pro   │ │Elite │ │      │
│     │  │      │ │      │ │      │ │      │
│     │  │ FREE │ │$99   │ │$299  │ │      │
│     │  │      │ │      │ │      │ │      │
│     │  │✓ Feat│ │✓ Feat│ │✓ All │ │      │
│     │  │      │ │✓ More│ │✓ VIP │ │      │
│     │  └──────┘ └──────┘ └──────┘ │      │
│     │                              │      │
│     │   [ابدأ مجاناً]             │      │
│     └──────────────────────────────┘      │
│                                            │
│         ●────●────●────○                  │
└────────────────────────────────────────────┘
```

**Design Specs:**
- **Cards:** 3 pricing cards with varying shadows
- **Pro Card:** Highlighted with Electric Blue border (2px)
- **Price:** Cairo Bold, 48px, #0F172A
- **Features:** Tajawal Regular, 15px, #4B5563 with check icons (Mint Green)

---

### Slide 4: Data Visualization / Chart
**Modern Design:**
```
┌────────────────────────────────────────────┐
│  [Logo]                        [Tag: بيانات]│
│                                            │
│     ┌──────────────────────────────┐      │
│     │   رؤى قابلة للقياس          │      │
│     │   ──────────────────         │      │
│     │                              │      │
│     │      📊 [Chart/Graph]        │      │
│     │         ╱│╲                  │      │
│     │        ╱ │ ╲    [Growth:]   │      │
│     │       ╱  │  ╲   +127%]      │      │
│     │      ╱   │   ╲              │      │
│     │     ─────┴─────             │      │
│     │                              │      │
│     │   [📈] نمو مستمر            │      │
│     │   [🎯] دقة عالية            │      │
│     │   [⚡] سرعة فائقة           │      │
│     └──────────────────────────────┘      │
│                                            │
│         ●────●────●────●                  │
└────────────────────────────────────────────┘
```

**Design Specs:**
- **Chart:** Minimalist line chart with Electric Blue gradient fill
- **Stats:** Large numbers in Cairo Bold, Mint Green accent
- **Feature Icons:** Line icons with labels below

---

### Slide 5: Steps / Process
**Modern Design:**
```
┌────────────────────────────────────────────┐
│  [Logo]                        [Tag: خطوات]│
│                                            │
│     ┌──────────────────────────────┐      │
│     │   رحلة التحول في 3 خطوات    │      │
│     │   ──────────────────────     │      │
│     │                              │      │
│     │   ①  تحليل البيانات         │      │
│     │       ────────────           │      │
│     │       نجمع ونحلل بياناتك     │      │
│     │                              │      │
│     │       ↓                      │      │
│     │                              │      │
│     │   ②  توليد الرؤى            │      │
│     │       ────────────           │      │
│     │       الذكاء الاصطناعي       │      │
│     │       يستنتج الفرص           │      │
│     │                              │      │
│     │       ↓                      │      │
│     │                              │      │
│     │   ③  اتخاذ القرار           │      │
│     │       ────────────           │      │
│     │       قرارات مدعومة          │      │
│     │       بالبيانات              │      │
│     │                              │      │
│     └──────────────────────────────┘      │
│                                            │
│         ●────●────●────●                  │
└────────────────────────────────────────────┘
```

**Design Specs:**
- **Step Numbers:** Circles (48px) with Electric Blue background, white numbers
- **Connectors:** Dotted lines in #E2E8F0
- **Step Titles:** Cairo SemiBold, 22px, #0F172A
- **Step Descriptions:** Tajawal Regular, 15px, #4B5563

---

## 6. Visual Effects

### Shadows (Layered Depth)
```css
/* Soft Shadow (Cards) */
box-shadow: 0 4px 24px rgba(15, 23, 42, 0.06);

/* Medium Shadow (Hover) */
box-shadow: 0 8px 32px rgba(15, 23, 42, 0.12);

/* Strong Shadow (Buttons) */
box-shadow: 0 4px 16px rgba(37, 99, 235, 0.24);

/* Glow Effect (Active Elements) */
box-shadow: 0 0 24px rgba(37, 99, 235, 0.32);
```

### Gradients (Background Accents)
- Use **subtle** gradient overlays (opacity: 5-10%)
- Position in corners or behind cards
- Blur: 80-120px for soft diffusion

### Animations (For Digital Carousel)
```
Fade In: opacity 0→1, duration 0.5s, ease: easeOut
Slide Up: y: 20px→0, duration 0.5s, delay 0.2s
Scale: scale 0.95→1, duration 0.4s
```

---

## 7. RTL Alignment Rules

### Text Direction
- **All text:** `direction: rtl; text-align: right;`
- **Numbers:** Can remain LTR if part of data viz
- **Icons:** Mirror if direction-specific (arrows, chevrons)

### Layout Mirroring
- Navigation: Right-to-left
- Pagination: Start from right
- Social proof avatars: Stack from right

---

## 8. Canva Implementation Checklist

### Before You Start
- [ ] Set canvas size: 1080x1080px (Instagram) or 1920x1080px (Presentation)
- [ ] Import fonts: Cairo, Tajawal, Almarai (via Canva Pro or upload)
- [ ] Create color palette swatches in Canva
- [ ] Prepare logo PNG (transparent background)

### For Each Slide
- [ ] Apply white/light gray background
- [ ] Add subtle gradient overlay (corner, 5% opacity)
- [ ] Place logo in top-right or top-left
- [ ] Add tag/badge in opposite corner
- [ ] Create card container (rounded 25-35px)
- [ ] Add headline (Cairo Bold, Charcoal)
- [ ] Add subtitle (Cairo SemiBold, Electric Blue)
- [ ] Add body text (Tajawal Regular, Dark Gray)
- [ ] Insert pill-shaped button or CTA
- [ ] Add minimalist icons (line style)
- [ ] Apply soft shadow to cards
- [ ] Add pagination dots at bottom
- [ ] Ensure RTL alignment throughout

### Export Settings
- **Format:** PNG (transparent if needed)
- **Quality:** High (300 DPI for print, 72 DPI for web)
- **Pages:** All slides as separate files or combined PDF

---

## 9. Assets Needed

### Icons (Minimalist Line Style)
- 📊 Chart/Analytics
- 🎯 Target/Goal
- ⚡ Speed/Power
- 📈 Growth
- 🤖 AI/Robot
- ✓ Checkmark
- → Arrow (RTL direction)
- 👤 User/Avatar

### Logo Variations
- Primary: Al-Tajer Digital (full color)
- Monochrome: White version for dark backgrounds
- Icon only: For small spaces

### Background Elements
- Soft gradient blobs (Electric Blue, Mint, Purple)
- Abstract geometric shapes (circles, waves)
- Subtle grid/dot patterns

---

## 10. Quick Reference Card

```
┌─────────────────────────────────────────┐
│  Al-Tajer Digital - Design Tokens      │
├─────────────────────────────────────────┤
│  BG: #FFFFFF / #F8FAFC                  │
│  Accent: #2563EB (Electric Blue)        │
│  Headlines: #0F172A (Charcoal)          │
│  Body: #4B5563 (Dark Gray)              │
│  Success: #10B981 (Mint)                │
│  Premium: #A855F7 (Purple)              │
│  Alert: #F97316 (Orange)                │
│                                         │
│  Font: Cairo / Tajawal / Almarai        │
│  Radius: 25-35px (cards), 9999px (pills)│
│  Shadow: 0 4px 24px rgba(15,23,42,0.06) │
│  RTL: Always right-aligned              │
└─────────────────────────────────────────┘
```

---

## 📞 Support

For questions or clarifications on this design guide, refer to the Al-Tajer Digital brand guidelines or contact the design team.

**Version:** 1.0  
**Last Updated:** 2025  
**Brand:** Al-Tajer Digital | التاجر الرقمي
