# 🌟 Professional CV & Portfolio Website

موقع سيرة ذاتية (CV / Portfolio) متكامل وجاهز للرفع على **GitHub** والاستضافة على أي منصة (Render, Railway, Vercel, Supabase).

## 🚀 المميزات
- **الواجهة الأمامية (Frontend):**
  - متجاوبة 100% مع كافة الشاشات (Mobile & Desktop).
  - دعم كامل للغتين (العربية والإنجليزية) وتغيير اتجاه الكتابة `RTL / LTR`.
  - الوضع الليلي والنهاري (Dark / Light Mode) مع حفظ التفضيل.
  - مركز تواصل متكامل مع إمكانية نسخ البريد والهاتف بضغطة واحدة، وروابط واتساب، لينكد إن، جيت هب.
- **الواجهة الخلفية (Backend):**
  - خادم **Node.js + Express** مدمج يستقبل طلبات نموذج المراسلة `/api/contact`.
  - كود بديل جاهز لـ **Supabase Edge Function** في مجلد `supabase/functions/contact/`.

---

## 🛠 طريقة التشغيل محلياً (Local Setup)

1. فك ضغط الملف وتوجه إلى المجلد:
   ```bash
   cd cv-portfolio-fullstack
   ```

2. تثبيت الحزم:
   ```bash
   npm install
   ```

3. تشغيل الخادم:
   ```bash
   npm start
   ```
   أو في وضع التطوير:
   ```bash
   npm run dev
   ```

4. افتح المتصفح على: `http://localhost:3000`

---

## 📤 طريقة الرفع على GitHub

```bash
git init
git add .
git commit -m "Initial commit - CV portfolio with backend"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO_NAME.git
git push -u origin main
```
