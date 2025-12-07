-- تحديث كلمة مرور المشرف 'abdoudev' لتصبح 'admin123'
UPDATE admins
SET password_hash = 'admin123'
WHERE username = 'abdoudev';
