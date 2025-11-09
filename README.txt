تعليمات سريعة لتشغيل المشروع (XAMPP على جهازك المحلي)
----------------------------------------------------
1. انسخ المجلد 'project_hidaya' إلى مجلد htdocs داخل مجلد XAMPP (مثال: C:\xampp\htdocs\project_hidaya)
2. شغّل Apache و MySQL من لوحة تحكم XAMPP.
3. افتح phpMyAdmin على http://localhost/phpmyadmin
   - أنشئ قاعدة بيانات جديدة باسم: hidaya_db
   - استورد الملف hidaya_db.sql الموجود في المجلد (Import -> اختر الملف -> Go)
4. افتح المتصفح واذهب إلى:
   http://localhost/project_hidaya/index.php
5. لإضافة منتجات (واجهة إدارة بسيطة) افتح:
   http://localhost/project_hidaya/admin.html
   (يمكنك إضافة اسم المنتج، السعر، وصف ورفع رابط صورة — في هذا المثال نستخدم مسار صورة افتراضي images/placeholder.png)

ملاحظات تقنية
--------------
- ملفات API موجودة في المجلد api/ وتتعامل مع الجلسة (session) لحفظ سلة المشتريات.
- قاعدة البيانات تحتوي على جداول: products, users (هيكل أساسي), orders, order_items.
- الكود يستخدم MySQLi مع prepared statements للحد من مخاطر SQL injection.
- هذا مشروع تعليمي بسيط؛ لا يستخدم مصادقة ولا تخزين آمن لكلمات المرور. لا تستخدمه في إنتاج بدون تحسينات أمنية.
