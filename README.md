<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# رادار المصمم - Radar Al-Mustathmir

مصمم كاروسيل تفاعلي مع تكامل الذكاء الاصطناعي

## ✨ الميزات

- 🎨 **مصمم كاروسيل مرئي** - معاينة مباشرة للتصميم
- 🤖 **توليد صور بالذكاء الاصطناعي** - تكامل مع Gemini AI
- 🖼️ **نظام شعارات متقدم**:
  - 4 شعارات جاهزة للاختيار
  - رفع شعار مخصص من الجهاز
  - إزالة الشعار بسهولة
  - معاينة فورية للشعار
- 🎭 **15 ثيم متقدم** - ألوان عصرية مع تدرجات وتأثيرات بصرية:
  - زمرد، منتصف الليل، غروب الشمس، الورد، السماوي
  - العنبر، الغابة، القرمزي، الملكي، القطب الشمالي
  - الحمم، السديم، الذهبي، الفضي، بسيط
- 📤 **تصدير عالي الجودة** - PNG بدقة 3x
- 🎬 **حركات سلسة** - Framer Motion للانتقالات
- 📱 **متجاوب** - يعمل على جميع الأجهزة

## 🚀 النشر على Vercel

### الطريقة 1: ربط GitHub (موصى به)

1. ارفع المشروع على مستودع GitHub
2. اذهب إلى [Vercel Dashboard](https://vercel.com/dashboard)
3. انقر على **"Add New Project"**
4. اختر المستودع من GitHub
5. في إعدادات البناء، أضف متغير البيئة:
   - `GEMINI_API_KEY`: مفتاح API الخاص بك
6. انقر على **"Deploy"**

### الطريقة 2: Vercel CLI

```bash
# تثبيت Vercel CLI
npm install -g vercel

# تسجيل الدخول
vercel login

# رفع المشروع
vercel

# إعداد متغيرات البيئة
vercel env add GEMINI_API_KEY

# إعادة نشر
vercel --prod
```

## التشغيل محليًا

**المتطلبات:** Node.js 18+

1. تثبيت المكتبات:
   ```bash
   npm install
   ```

2. إنشاء ملف `.env.local` وإضافة مفتاح API:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```

3. تشغيل التطبيق:
   ```bash
   npm run dev
   ```

4. افتح المتصفح على: `http://localhost:3000`

## الأوامر المتاحة

```bash
npm run dev      # تشغيل وضع التطوير
npm run build    # بناء للإنتاج
npm run preview  # معاينة البناء
```

## الهيكل

```
├── components/       # مكونات React
│   ├── Canvas.tsx   # منطقة التصميم
│   └── Sidebar.tsx  # لوحة التحكم
├── services/         # خدمات API
│   └── geminiService.ts
├── index.css         # الأنماط العامة
├── App.tsx           # المكون الرئيسي
└── vercel.json       # إعدادات Vercel
```
