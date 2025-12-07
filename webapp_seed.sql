-- =============================================
-- AbdouDev Portfolio Seed Data
-- =============================================

-- Insert default admin (password: admin123 - hashed with simple hash for demo)
INSERT OR IGNORE INTO admins (username, password_hash) VALUES 
  ('abdoudev', 'admin123');

-- Insert sample projects
INSERT OR IGNORE INTO projects (title, title_ar, description, description_ar, project_type, image_url, technologies, featured, sort_order, status) VALUES 
  (
    'E-Commerce Store',
    'متجر إلكتروني متكامل',
    'A fully responsive e-commerce platform with payment integration, inventory management, and admin dashboard.',
    'منصة تجارة إلكترونية متكاملة مع تكامل الدفع وإدارة المخزون ولوحة تحكم إدارية.',
    'store',
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800',
    '["React", "Node.js", "MongoDB", "Stripe", "Tailwind CSS"]',
    1,
    1,
    'published'
  ),
  (
    'Business Landing Page',
    'صفحة هبوط احترافية',
    'Modern landing page with stunning animations and optimized for conversions.',
    'صفحة هبوط عصرية مع تأثيرات بصرية مذهلة ومحسّنة للتحويلات.',
    'landing',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
    '["HTML5", "CSS3", "JavaScript", "GSAP"]',
    1,
    2,
    'published'
  ),
  (
    'Admin Dashboard',
    'لوحة تحكم إدارية',
    'Comprehensive admin dashboard with analytics, user management, and reporting features.',
    'لوحة تحكم شاملة مع التحليلات وإدارة المستخدمين وميزات التقارير.',
    'dashboard',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
    '["React", "TypeScript", "Chart.js", "Tailwind CSS"]',
    1,
    3,
    'published'
  ),
  (
    'Portfolio Website',
    'موقع بورتفوليو شخصي',
    'Creative portfolio website with smooth scrolling, parallax effects, and contact form.',
    'موقع بورتفوليو إبداعي مع تمرير سلس وتأثيرات بارالاكس ونموذج اتصال.',
    'website',
    'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800',
    '["HTML5", "CSS3", "JavaScript", "AOS"]',
    0,
    4,
    'published'
  ),
  (
    'Restaurant Website',
    'موقع مطعم',
    'Beautiful restaurant website with online menu, reservation system, and gallery.',
    'موقع مطعم جميل مع قائمة طعام إلكترونية ونظام حجز ومعرض صور.',
    'website',
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
    '["React", "Firebase", "Styled Components"]',
    0,
    5,
    'published'
  );

-- Insert packages
INSERT OR IGNORE INTO packages (name, name_ar, description, description_ar, price, duration_days, features, features_ar, package_type, is_popular, sort_order) VALUES 
  (
    'Basic',
    'الباقة الأساسية',
    'Perfect for small businesses and personal projects',
    'مثالية للمشاريع الصغيرة والشخصية',
    299,
    7,
    '["1-3 Pages", "Responsive Design", "Contact Form", "Basic SEO", "1 Week Support"]',
    '["1-3 صفحات", "تصميم متجاوب", "نموذج اتصال", "SEO أساسي", "دعم لمدة أسبوع"]',
    'basic',
    0,
    1
  ),
  (
    'Advanced',
    'الباقة المتقدمة',
    'Ideal for growing businesses with more needs',
    'مثالية للشركات النامية',
    599,
    14,
    '["5-10 Pages", "Responsive Design", "Contact Form", "Advanced SEO", "Admin Panel", "2 Weeks Support", "Social Media Integration"]',
    '["5-10 صفحات", "تصميم متجاوب", "نموذج اتصال", "SEO متقدم", "لوحة تحكم", "دعم لأسبوعين", "تكامل وسائل التواصل"]',
    'advanced',
    1,
    2
  ),
  (
    'Premium',
    'الباقة المميزة',
    'Complete solution for large businesses',
    'حل متكامل للشركات الكبيرة',
    999,
    30,
    '["Unlimited Pages", "Responsive Design", "Contact Form", "Advanced SEO", "Full Admin Panel", "E-commerce Ready", "1 Month Support", "Priority Support", "Analytics Integration", "Performance Optimization"]',
    '["صفحات غير محدودة", "تصميم متجاوب", "نموذج اتصال", "SEO متقدم", "لوحة تحكم كاملة", "جاهز للتجارة الإلكترونية", "دعم لشهر", "دعم أولوي", "تكامل التحليلات", "تحسين الأداء"]',
    'premium',
    0,
    3
  );

-- Insert skills
INSERT OR IGNORE INTO skills (name, category, icon, proficiency, sort_order) VALUES 
  ('HTML5', 'frontend', 'fab fa-html5', 95, 1),
  ('CSS3', 'frontend', 'fab fa-css3-alt', 95, 2),
  ('JavaScript', 'frontend', 'fab fa-js-square', 90, 3),
  ('React', 'frontend', 'fab fa-react', 85, 4),
  ('TypeScript', 'frontend', 'fas fa-code', 80, 5),
  ('Tailwind CSS', 'frontend', 'fas fa-wind', 90, 6),
  ('Node.js', 'backend', 'fab fa-node-js', 80, 7),
  ('MongoDB', 'backend', 'fas fa-database', 75, 8),
  ('Git', 'tools', 'fab fa-git-alt', 85, 9),
  ('Figma', 'design', 'fab fa-figma', 80, 10),
  ('UI/UX Design', 'design', 'fas fa-palette', 85, 11),
  ('Responsive Design', 'design', 'fas fa-mobile-alt', 95, 12);

-- Insert default settings
INSERT OR IGNORE INTO settings (setting_key, setting_value) VALUES 
  ('site_title', 'AbdouDev | Web Developer'),
  ('site_description', 'Professional Web Developer specializing in modern websites and e-commerce solutions'),
  ('contact_email', 'abdoudev88@gmail.com'),
  ('contact_phone', '0778996694'),
  ('instagram_url', 'https://www.instagram.com/abdou_______rb/?hl=en'),
  ('facebook_url', 'https://www.facebook.com/abdou.rb.246259'),
  ('github_url', 'https://github.com/abdoudev'),
  ('base_price_website', '299'),
  ('base_price_store', '599'),
  ('base_price_landing', '199'),
  ('base_price_dashboard', '499'),
  ('price_per_page', '50'),
  ('price_multilingual', '100'),
  ('admin_secret_path', 'admin-abdoudev-2024');
