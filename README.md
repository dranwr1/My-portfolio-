# Portfolio and CV

موقع سيرة ذاتية احترافي ثنائي اللغة مبني بـ HTML وCSS وJavaScript مع خادم Express خفيف.

## المميزات

- واجهة متجاوبة للهواتف والشاشات المكتبية.
- دعم كامل للعربية واتجاه RTL والإنجليزية واتجاه LTR.
- وضع فاتح وداكن يحفظ تفضيلات المستخدم.
- أقسام منفصلة: نبذة، مهارات، خبرات، مشاريع، وتواصل.
- نموذج تواصل موصل بنهاية `/api/contact`.
- بنية ملفات واضحة وملفات SEO أساسية.

## البنية

```text
public/
  index.html
  robots.txt
  sitemap.xml
  assets/
    css/styles.css
    js/main.js
    images/favicon.svg
src/
  server.js
```

## التشغيل

```bash
npm install
npm start
```

لبيئة التطوير مع إعادة التشغيل التلقائية:

```bash
npm run dev
```

يفتح الموقع افتراضيًا على `http://localhost:3000`.

## إعدادات البيئة

انسخ `.env.example` إلى `.env` عند الحاجة:

```text
PORT=3000
NODE_ENV=development
CONTACT_WEBHOOK_URL=
```

عند ضبط `CONTACT_WEBHOOK_URL` ترسل الرسائل عبر POST بصيغة JSON. دون إعداد رابط، تُكتب رسالة الاتصال في سجلات الخادم فقط.

## التحقق

```bash
npm run check
```
