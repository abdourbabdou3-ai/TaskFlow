-- =============================================
-- AbdouDev Portfolio Database Schema
-- =============================================

-- Admin users table for authentication
CREATE TABLE IF NOT EXISTS admins (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Projects table for portfolio
CREATE TABLE IF NOT EXISTS projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  title_ar TEXT,
  description TEXT NOT NULL,
  description_ar TEXT,
  project_type TEXT NOT NULL, -- website, store, landing, dashboard, other
  image_url TEXT,
  images TEXT, -- JSON array of additional images
  live_url TEXT,
  github_url TEXT,
  technologies TEXT NOT NULL, -- JSON array
  featured INTEGER DEFAULT 0,
  sort_order INTEGER DEFAULT 0,
  status TEXT DEFAULT 'published', -- published, draft
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Packages/Plans table
CREATE TABLE IF NOT EXISTS packages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  name_ar TEXT,
  description TEXT,
  description_ar TEXT,
  price REAL NOT NULL,
  duration_days INTEGER NOT NULL,
  features TEXT NOT NULL, -- JSON array
  features_ar TEXT, -- JSON array in Arabic
  package_type TEXT NOT NULL, -- basic, advanced, premium
  is_popular INTEGER DEFAULT 0,
  sort_order INTEGER DEFAULT 0,
  status TEXT DEFAULT 'active', -- active, inactive
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Project requests from clients
CREATE TABLE IF NOT EXISTS project_requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  -- Project details
  project_name TEXT NOT NULL,
  project_type TEXT NOT NULL,
  preferred_colors TEXT,
  site_languages TEXT, -- JSON array
  programming_languages TEXT, -- JSON array
  pages_count INTEGER,
  additional_info TEXT,
  -- Pricing estimate
  estimated_price REAL,
  estimated_duration INTEGER, -- days
  -- Client info
  client_name TEXT NOT NULL,
  client_email TEXT NOT NULL,
  client_phone TEXT,
  client_notes TEXT,
  -- Status management
  status TEXT DEFAULT 'new', -- new, contacted, negotiating, completed, cancelled
  admin_notes TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Skills table
CREATE TABLE IF NOT EXISTS skills (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  category TEXT NOT NULL, -- frontend, backend, tools, design
  icon TEXT,
  proficiency INTEGER DEFAULT 80, -- 0-100
  sort_order INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Site settings
CREATE TABLE IF NOT EXISTS settings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  setting_key TEXT UNIQUE NOT NULL,
  setting_value TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for better performance
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);
CREATE INDEX IF NOT EXISTS idx_projects_featured ON projects(featured);
CREATE INDEX IF NOT EXISTS idx_packages_status ON packages(status);
CREATE INDEX IF NOT EXISTS idx_requests_status ON project_requests(status);
CREATE INDEX IF NOT EXISTS idx_requests_email ON project_requests(client_email);
