# ميزة اختيار الشعار

## نظرة عامة
تم إضافة نظام متقدم لاختيار الشعارات يسمح للمستخدمين بـ:
- اختيار شعار من قائمة جاهزة (4 شعارات متوفرة)
- رفع شعار مخصص من الجهاز
- إزالة الشعار تماماً
- معاينة الشعار الحالي قبل التطبيق

## الملفات المستخدمة

### الشعارات الجاهزة
توجد في مجلد `logooo/`:
- `logo-1.png` - شعار 1
- `logo-2.png` - شعار 2
- `logo-3.png` - شعار 3
- `logo-4.png` - شعار 4

### المكونات المعدلة
- `components/Sidebar.tsx` - إضافة واجهة اختيار الشعار
- `index.css` - إضافة أنماط CSS للشعارات
- `components/Canvas.tsx` - عرض الشعار المختار

## كيفية الاستخدام

### 1. اختيار شعار جاهز
1. افتح لوحة التحكم الجانبية
2. انتقل إلى قسم "شعار المنصة (Logo)"
3. انقر على أحد الشعارات الأربعة المتاحة
4. سيتم تطبيق الشعار فوراً على التصميم

### 2. رفع شعار مخصص
1. انقر على زر "رفع شعار من الجهاز"
2. اختر ملف الصورة من جهازك
3. سيتم تطبيق الشعار المخصص فوراً

### 3. إزالة الشعار
- انقر على زر "X" الأحمر الذي يظهر فوق الشعار الحالي
- أو اختر شعاراً جديداً لاستبدال الحالي

## البنية التقنية

### CSS Classes
```css
.current-logo-preview      - حاوية معاينة الشعار الحالي
.current-logo-image        - صورة الشعار الحالي
.btn-remove-logo           - زر الإزالة
.predefined-logos-section  - قسم الشعارات الجاهزة
.predefined-logos-grid     - شبكة عرض الشعارات
.predefined-logo-btn       - زر اختيار الشعار
.predefined-logo-btn--active - حالة الشعار المحدد
```

### إعدادات Vite
- تم تكوين `publicDir: 'public'` في `vite.config.ts`
- يتم نسخ مجلد `logooo` تلقائياً إلى `dist` عند البناء
- الشعارات متاحة على المسار: `/logooo/logo-X.png`

## النشر على Vercel

عند النشر على Vercel:
1. يتم نسخ مجلد `logooo` إلى `dist` تلقائياً
2. الشعارات متاحة عبر: `https://your-domain.com/logooo/logo-1.png`
3. تم إضافة `Cache-Control` للشعارات لتحسين الأداء

## إضافة شعارات جديدة

لإضافة شعارات جديدة:

1. أضف ملف الصورة إلى مجلد `logooo/`
2. قم بتحديث المصفوفة `AVAILABLE_LOGOS` في `Sidebar.tsx`:

```typescript
const AVAILABLE_LOGOS = [
  { id: 'logo-1', src: '/logooo/logo-1.png', name: 'شعار 1' },
  { id: 'logo-2', src: '/logooo/logo-2.png', name: 'شعار 2' },
  { id: 'logo-3', src: '/logooo/logo-3.png', name: 'شعار 3' },
  { id: 'logo-4', src: '/logooo/logo-4.png', name: 'شعار 4' },
  { id: 'logo-5', src: '/logooo/logo-5.png', name: 'شعار 5' } // جديد
];
```

3. قم بتحديث `grid-template-columns` في CSS إذا أردت عرض أكثر من 4 شعارات:

```css
.predefined-logos-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr); /* تغيير من 4 إلى 5 */
  gap: 8px;
}
```

## الاستجابة (Responsive)

- حجم الشعار الحالي: `max-height: 60px`, `max-width: 200px`
- حجم أزرار الشعارات: `aspect-ratio: 1` (مربعة)
- الشبكة: 4 أعمدة على جميع الأحجام

## الوصول (Accessibility)

- كل زر شعار يحتوي على `title` و `alt` للنصوص العربية
- زر الإزالة يحتوي على `title="إزالة الشعار"`
- يمكن استخدام لوحة المفاتيح للتنقل بين الشعارات
