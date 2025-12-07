# AbdouDev Portfolio - بورتفوليو شخصي احترافي

## نظرة عامة
بورتفوليو شخصي أسطوري واحترافي لـ **AbdouDev** كمطور مواقع ومتاجر إلكترونية، مع لوحة إدارة خاصة لإدارة المحتوى والعملاء.

## 🌐 الروابط
- **البورتفوليو**: `https://your-domain.pages.dev`
- **لوحة التحكم**: `https://your-domain.pages.dev/admin-abdoudev-2024`
- **تسجيل الدخول**: `https://your-domain.pages.dev/admin-abdoudev-2024/login`

## ✨ المميزات المكتملة

### 1. واجهة البورتفوليو
- ✅ قسم تعريف شخصي (من أنا، الخبرة، المهارات)
- ✅ قسم الأعمال السابقة مع صور ووصف والتقنيات
- ✅ قسم الخدمات (مواقع، متاجر، صفحات هبوط، لوحات تحكم)
- ✅ قسم الباقات والأسعار
- ✅ قسم تواصل (البريد، الهاتف، إنستغرام، فيسبوك)
- ✅ تصميم عصري مع Glassmorphism
- ✅ تمرير سلس (Smooth Scroll)

### 2. الأنيميشن والتأثيرات
- ✅ حركات دخول ناعمة للعناصر
- ✅ تأثير Float للأيقونات
- ✅ Gradient متحرك للخلفية
- ✅ تأثيرات Hover على البطاقات
- ✅ شريط التقدم للمهارات
- ✅ قائمة متحركة للموبايل

### 3. نظام طلب المشروع
- ✅ نموذج تفاعلي متعدد الخطوات
- ✅ اختيار نوع المشروع
- ✅ اختيار الألوان المفضلة
- ✅ اختيار لغات الموقع
- ✅ اختيار اللغات البرمجية
- ✅ عدد الصفحات
- ✅ معلومات إضافية مخصصة
- ✅ حساب السعر التقديري آلياً
- ✅ حساب المدة التقديرية
- ✅ حفظ معلومات العميل في قاعدة البيانات

### 4. لوحة الإدارة (Dashboard)
- ✅ تسجيل دخول آمن
- ✅ إحصائيات سريعة
- ✅ إدارة المشاريع (إضافة/تعديل/حذف)
- ✅ إدارة الباقات (إضافة/تعديل/حذف)
- ✅ عرض طلبات العملاء
- ✅ تغيير حالة الطلبات
- ✅ عرض تفاصيل كل طلب
- ✅ إعدادات الأسعار

## 🔗 مسارات API

### Public APIs
| Method | Path | الوصف |
|--------|------|-------|
| GET | `/api/projects` | الحصول على المشاريع المنشورة |
| GET | `/api/packages` | الحصول على الباقات النشطة |
| GET | `/api/skills` | الحصول على المهارات |
| GET | `/api/settings` | الحصول على الإعدادات |
| POST | `/api/estimate` | حساب السعر التقديري |
| POST | `/api/request` | إرسال طلب مشروع |

### Admin APIs
| Method | Path | الوصف |
|--------|------|-------|
| POST | `/api/admin/login` | تسجيل دخول المدير |
| GET/POST | `/api/admin/projects` | إدارة المشاريع |
| PUT/DELETE | `/api/admin/projects/:id` | تعديل/حذف مشروع |
| GET/POST | `/api/admin/packages` | إدارة الباقات |
| PUT/DELETE | `/api/admin/packages/:id` | تعديل/حذف باقة |
| GET | `/api/admin/requests` | عرض الطلبات |
| PUT/DELETE | `/api/admin/requests/:id` | تعديل/حذف طلب |
| PUT | `/api/admin/settings` | تحديث الإعدادات |

## 🗄️ هيكل قاعدة البيانات

### الجداول
- **admins**: مستخدمي الإدارة
- **projects**: المشاريع
- **packages**: الباقات
- **project_requests**: طلبات العملاء
- **skills**: المهارات
- **settings**: إعدادات الموقع

## 🚀 التشغيل محلياً

```bash
# تثبيت التبعيات
npm install

# تطبيق migrations
npm run db:migrate:local

# إضافة البيانات التجريبية
npm run db:seed

# بناء المشروع
npm run build

# تشغيل الخادم
npm run dev:sandbox
```

## 📦 النشر على Cloudflare Pages

```bash
# إنشاء قاعدة بيانات D1
npx wrangler d1 create portfolio-db

# تحديث database_id في wrangler.jsonc

# تطبيق migrations على production
npm run db:migrate:prod

# نشر المشروع
npm run deploy:prod
```

## 🔐 بيانات الدخول الافتراضية
- **اسم المستخدم**: abdoudev
- **كلمة المرور**: admin123

> ⚠️ **هام**: يجب تغيير كلمة المرور في بيئة الإنتاج!

## 📞 معلومات التواصل
- **البريد**: abdoudev88@gmail.com
- **الهاتف**: 0778996694
- **إنستغرام**: [@abdou_______rb](https://www.instagram.com/abdou_______rb/?hl=en)
- **فيسبوك**: [Abdou RB](https://www.facebook.com/abdou.rb.246259)

## 🛠️ التقنيات المستخدمة
- **Backend**: Hono Framework
- **Database**: Cloudflare D1 (SQLite)
- **Frontend**: HTML5, CSS3, JavaScript
- **Styling**: Tailwind CSS
- **Icons**: Font Awesome
- **Deployment**: Cloudflare Pages

## 📋 التطويرات المستقبلية
- [ ] إشعارات البريد الإلكتروني عند استلام طلب جديد
- [ ] قسم الشهادات والتقييمات
- [ ] مدونة تقنية
- [ ] وضع مظلم/فاتح
- [ ] دعم المزيد من اللغات
- [ ] تكامل مع WhatsApp

---
**Designed & Developed by AbdouDev** 💻
