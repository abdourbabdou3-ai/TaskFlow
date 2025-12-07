-- جدول المشرفين
CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL
);

-- جدول المشاريع
CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    title_ar TEXT,
    description TEXT,
    description_ar TEXT,
    project_type TEXT,
    image_url TEXT,
    technologies TEXT,
    featured INTEGER,
    sort_order INTEGER,
    status TEXT
);

-- جدول الباقات
CREATE TABLE IF NOT EXISTS packages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    name_ar TEXT,
    description TEXT,
    description_ar TEXT,
    price INTEGER,
    duration_days INTEGER,
    features TEXT,
    features_ar TEXT,
    package_type TEXT,
    is_popular INTEGER,
    sort_order INTEGER
);

-- جدول المهارات
CREATE TABLE IF NOT EXISTS skills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    category TEXT,
    icon TEXT,
    proficiency INTEGER,
    sort_order INTEGER
);

-- جدول الإعدادات
CREATE TABLE IF NOT EXISTS settings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    setting_key TEXT UNIQUE,
    setting_value TEXT
);
