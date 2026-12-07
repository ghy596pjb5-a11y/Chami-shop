# CHAMI SHOP

متجر عربي RTL لإكسسوارات الهواتف، منشور عبر GitHub Pages.

## الملفات
- `index.html`: بنية المتجر.
- `style.css`: التصميم المتجاوب.
- `script.js`: السلة، الطلب عبر واتساب، وجلب المنتجات من Supabase.

## إعداد Supabase
تم ضبط عنوان المشروع والمفتاح العام (publishable) في أعلى `script.js`.

جدول `public.products` المستخدم من الموقع يحتوي على الأعمدة:
`id, name, description, price, image_url, category, stock, is_active, created_at`.

القيم المقترحة لحقل `category` تطابق أزرار التصنيف:
- `cases` أغطية الهواتف
- `chargers` شواحن وكابلات
- `audio` سماعات
- `protection` حماية الشاشة

يقرأ المتجر المنتجات التي يكون `is_active = true` فقط. ضع رابط الصورة العام من Storage في `image_url`، واجعل ملفات صور المنتجات داخل bucket باسم `products`.

## مهم للأمان
- لا تضع `service_role` أو أي Secret key داخل ملفات الموقع.
- يجب أن تبقى RLS مفعّلة على الجداول.
- المفتاح الموجود في `script.js` هو publishable key فقط؛ صلاحيات الوصول الفعلية يحددها RLS.

## النشر
ارفع الملفات الأربعة إلى مستودع GitHub نفسه، مع استبدال النسخ القديمة، ثم انتظر تحديث GitHub Pages وأعد تحميل الموقع.

## إضافة منتج
من Supabase افتح Table Editor ثم `products` وأضف صفاً جديداً، واجعل `is_active` مفعّلاً. ارفع الصورة إلى Storage bucket `products` ثم ضع Public URL في `image_url`.
