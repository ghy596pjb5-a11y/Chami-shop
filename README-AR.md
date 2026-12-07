# CHAMI SHOP — النسخة الجديدة

## الملفات
- `index.html`: واجهة المتجر.
- `style.css`: التصميم.
- `config.js`: رابط Supabase والمفتاح العام ورقم واتساب.
- `app.js`: عرض المنتجات والسلة والطلب عبر واتساب.
- `admin.html` و`admin.js`: لوحة إدارة المنتجات.
- `supabase-setup.sql`: إنشاء الجداول وسياسات الأمان.

## الإعداد
1. في Supabase افتح SQL Editor وشغّل كامل محتوى `supabase-setup.sql`.
2. أنشئ مستخدماً للمسؤول من Authentication → Users → Add user، ببريد وكلمة مرور تملكهما.
3. انسخ UUID الخاص بالمستخدم من صفحة Users.
4. في SQL Editor نفّذ: `insert into public.store_admins (user_id) values ('ضع-UUID-هنا');`
5. ارفع الملفات كلها إلى جذر مستودع GitHub نفسه، ثم انتظر GitHub Pages.
6. افتح `https://USERNAME.github.io/REPOSITORY/admin.html` وسجّل الدخول ببريد وكلمة مرور المستخدم الذي أنشأته.
7. أضف المنتجات والصور من لوحة الإدارة. صفحة المتجر الرئيسية تعرض المنتجات النشطة.

## الأمان
- المفتاح في `config.js` هو Publishable key مخصص للواجهة العامة. لا تضع Secret أو service_role key في GitHub.
- أبقِ RLS مفعّلاً. لوحة الإدارة تتطلب مستخدماً مسجلاً ومضافاً إلى `store_admins`.
- لا تشارك كلمة مرور المسؤول.
- الطلب عبر واتساب فقط في هذه النسخة؛ لا يوجد دفع إلكتروني أو نظام شحن تلقائي.
