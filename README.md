# عدسة | Adasa Photography Blog

مشروع React + Vite عربي باتجاه RTL، مبني على ملف البيانات `public/data.json` المرفق.

## التشغيل
1. ثبّت Node.js (نسخة LTS).
2. افتح هذا المجلد في VS Code.
3. افتح Terminal داخل المجلد ونفّذ:
   ```bash
   npm install
   npm run dev
   ```
4. افتح الرابط الذي يظهر في Terminal (غالباً http://localhost:5173).

## الوظائف الموجودة
- Home Page و Blog Page و Blog Details و 404.
- React Router مع مسار ديناميكي `/blog/:slug`.
- تحميل بيانات المقالات من JSON محلياً دون API.
- بحث نصي في العنوان والوصف والمحتوى والكاتب والوسوم.
- فلترة حسب التصنيف.
- Grid / List View.
- Pagination بمعدل 6 مقالات في الصفحة.
- تصميم Responsive ودعم RTL.

## هيكل الملفات
- `src/App.jsx`: تحميل JSON وتعريف Routes.
- `src/components`: Navbar و Footer و PostCard.
- `src/pages`: صفحات الموقع.
- `src/styles.css`: كل التنسيقات.
- `public/data.json`: بيانات المقالات الأصلية.
