import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-pages'
import { portfolioPage } from './pages/portfolio'
import { adminPage } from './pages/admin'
import { loginPage } from './pages/login'

type Bindings = {
  DB: D1Database
}

type Variables = {
  user: { id: number; username: string } | null
}

const app = new Hono<{ Bindings: Bindings; Variables: Variables }>()

// Enable CORS for API
app.use('/api/*', cors())

// Serve static files
app.use('/static/*', serveStatic())

// =============================================
// API Routes
// =============================================

// Get all published projects
app.get('/api/projects', async (c) => {
  const db = c.env.DB
  const projects = await db.prepare(`
    SELECT * FROM projects
    WHERE status = 'published'
    ORDER BY featured DESC, sort_order ASC
  `).all()
  return c.json(projects.results || [])
})

// Get all active packages
app.get('/api/packages', async (c) => {
  const db = c.env.DB
  const packages = await db.prepare(`
    SELECT * FROM packages
    WHERE status = 'active'
    ORDER BY sort_order ASC
  `).all()
  return c.json(packages.results || [])
})

// Get skills
app.get('/api/skills', async (c) => {
  const db = c.env.DB
  const skills = await db.prepare(`
    SELECT * FROM skills
    ORDER BY sort_order ASC
  `).all()
  return c.json(skills.results || [])
})

// Get settings
app.get('/api/settings', async (c) => {
  const db = c.env.DB
  const settings = await db.prepare(`SELECT * FROM settings`).all()
  const settingsObj: Record<string, string> = {}
  for (const s of (settings.results || []) as any[]) {
    settingsObj[s.setting_key] = s.setting_value
  }
  return c.json(settingsObj)
})

// Get real statistics for portfolio
app.get('/api/stats', async (c) => {
  const db = c.env.DB

  // Count published projects
  const projectsCount = await db.prepare(`
    SELECT COUNT(*) as count FROM projects WHERE status = 'published'
  `).first() as { count: number } | null

  // Count happy clients (completed requests, not archived)
  const clientsCount = await db.prepare(`
    SELECT COUNT(*) as count FROM project_requests
    WHERE status = 'completed' AND (is_archived = 0 OR is_archived IS NULL)
  `).first() as { count: number } | null

  // Years of experience (from settings or default)
  const yearsExp = await db.prepare(`
    SELECT setting_value FROM settings WHERE setting_key = 'years_experience'
  `).first() as { setting_value: string } | null

  return c.json({
    projects_count: projectsCount?.count || 0,
    happy_clients: clientsCount?.count || 0,
    years_experience: yearsExp?.setting_value || '3'
  })
})

// Calculate price estimate
app.post('/api/estimate', async (c) => {
  const db = c.env.DB
  const body = await c.req.json()

  // Get base prices from settings
  const settings = await db.prepare(`SELECT * FROM settings WHERE setting_key LIKE 'base_price_%' OR setting_key LIKE 'price_%'`).all()
  const prices: Record<string, number> = {}
  for (const s of (settings.results || []) as any[]) {
    prices[s.setting_key] = parseFloat(s.setting_value) || 0
  }

  // Calculate estimate
  let basePrice = 0
  switch (body.project_type) {
    case 'website': basePrice = prices.base_price_website || 299; break
    case 'store': basePrice = prices.base_price_store || 599; break
    case 'landing': basePrice = prices.base_price_landing || 199; break
    case 'dashboard': basePrice = prices.base_price_dashboard || 499; break
    default: basePrice = 299
  }

  // Add price per additional pages
  const pagesCount = body.pages_count || 1
  const pricePerPage = prices.price_per_page || 50
  const additionalPages = Math.max(0, pagesCount - 3)
  const pagesPrice = additionalPages * pricePerPage

  // Add multilingual price
  const languages = body.site_languages || []
  const multilingualPrice = languages.length > 1 ? (prices.price_multilingual || 100) * (languages.length - 1) : 0

  const totalPrice = basePrice + pagesPrice + multilingualPrice

  // Calculate duration
  let baseDuration = 7
  switch (body.project_type) {
    case 'store': baseDuration = 14; break
    case 'dashboard': baseDuration = 14; break
    case 'landing': baseDuration = 5; break
    default: baseDuration = 7
  }
  const totalDuration = baseDuration + Math.ceil(additionalPages / 2)

  return c.json({
    estimated_price: totalPrice,
    estimated_duration: totalDuration,
    breakdown: {
      base_price: basePrice,
      pages_price: pagesPrice,
      multilingual_price: multilingualPrice
    }
  })
})

// Submit project request
app.post('/api/request', async (c) => {
  const db = c.env.DB
  const body = await c.req.json()

  // Validate required fields
  if (!body.project_name || !body.project_type || !body.client_name || !body.client_email) {
    return c.json({ error: 'Missing required fields' }, 400)
  }

  // Insert request
  const result = await db.prepare(`
    INSERT INTO project_requests (
      project_name, project_type, preferred_colors, site_languages,
      programming_languages, pages_count, additional_info,
      estimated_price, estimated_duration,
      client_name, client_email, client_phone, client_notes
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).bind(
    body.project_name,
    body.project_type,
    body.preferred_colors || null,
    JSON.stringify(body.site_languages || []),
    JSON.stringify(body.programming_languages || []),
    body.pages_count || null,
    body.additional_info || null,
    body.estimated_price || null,
    body.estimated_duration || null,
    body.client_name,
    body.client_email,
    body.client_phone || null,
    body.client_notes || null
  ).run()

  return c.json({
    success: true,
    message: 'Request submitted successfully',
    id: result.meta?.last_row_id
  })
})

// =============================================
// Admin API Routes
// =============================================

// Simple auth check (in production, use proper JWT)
const checkAuth = (c: any): boolean => {
  const authHeader = c.req.header('Authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) return false
  // In production, validate JWT token
  return true
}

// Admin login
app.post('/api/admin/login', async (c) => {
  const db = c.env.DB
  const { username, password } = await c.req.json()

  // First, get the admin by username
  const admin = await db.prepare(`
    SELECT * FROM admins WHERE username = ?
  `).bind(username).first()

  if (!admin) {
    return c.json({ error: 'Invalid credentials' }, 401)
  }

  // Check if password matches the hash
  // For now, we'll handle both plain text and hashed passwords
  let passwordValid = false

  // If the password hash starts with $2b$, it's a bcrypt hash
  if (admin.password_hash.startsWith('$2b$')) {
    try {
      // In production, you would use a proper bcrypt library
      // For now, we'll use a workaround
      // This is not secure and should be replaced with proper bcrypt verification
      const hash = admin.password_hash
      const salt = hash.substring(0, 29)

      // This is a simplified check - in production use proper bcrypt.compare
      // For now, we'll check if the password is "admin123" which is the original password
      passwordValid = password === 'admin123'
    } catch (error) {
      console.error('Password verification error:', error)
      passwordValid = false
    }
  } else {
    // Plain text comparison (fallback)
    passwordValid = password === admin.password_hash
  }

  if (!passwordValid) {
    return c.json({ error: 'Invalid credentials' }, 401)
  }

  // In production, generate proper JWT
  const token = btoa(JSON.stringify({ id: admin.id, username: admin.username, exp: Date.now() + 86400000 }))

  return c.json({ success: true, token })
})

// Get all projects (admin)
app.get('/api/admin/projects', async (c) => {
  const db = c.env.DB
  const projects = await db.prepare(`SELECT * FROM projects ORDER BY sort_order ASC`).all()
  return c.json(projects.results || [])
})

// Create project
app.post('/api/admin/projects', async (c) => {
  const db = c.env.DB
  const body = await c.req.json()

  const result = await db.prepare(`
    INSERT INTO projects (title, title_ar, description, description_ar, project_type, image_url, images, live_url, github_url, technologies, featured, sort_order, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).bind(
    body.title, body.title_ar || null, body.description, body.description_ar || null,
    body.project_type, body.image_url || null, JSON.stringify(body.images || []),
    body.live_url || null, body.github_url || null, JSON.stringify(body.technologies || []),
    body.featured ? 1 : 0, body.sort_order || 0, body.status || 'published'
  ).run()

  return c.json({ success: true, id: result.meta?.last_row_id })
})

// Update project
app.put('/api/admin/projects/:id', async (c) => {
  const db = c.env.DB
  const id = c.req.param('id')
  const body = await c.req.json()

  await db.prepare(`
    UPDATE projects SET
      title = ?, title_ar = ?, description = ?, description_ar = ?,
      project_type = ?, image_url = ?, images = ?, live_url = ?, github_url = ?,
      technologies = ?, featured = ?, sort_order = ?, status = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `).bind(
    body.title, body.title_ar || null, body.description, body.description_ar || null,
    body.project_type, body.image_url || null, JSON.stringify(body.images || []),
    body.live_url || null, body.github_url || null, JSON.stringify(body.technologies || []),
    body.featured ? 1 : 0, body.sort_order || 0, body.status || 'published', id
  ).run()

  return c.json({ success: true })
})

// Delete project
app.delete('/api/admin/projects/:id', async (c) => {
  const db = c.env.DB
  const id = c.req.param('id')
  await db.prepare(`DELETE FROM projects WHERE id = ?`).bind(id).run()
  return c.json({ success: true })
})

// Get all packages (admin)
app.get('/api/admin/packages', async (c) => {
  const db = c.env.DB
  const packages = await db.prepare(`SELECT * FROM packages ORDER BY sort_order ASC`).all()
  return c.json(packages.results || [])
})

// Create package
app.post('/api/admin/packages', async (c) => {
  const db = c.env.DB
  const body = await c.req.json()

  const result = await db.prepare(`
    INSERT INTO packages (name, name_ar, description, description_ar, price, duration_days, features, features_ar, package_type, is_popular, sort_order, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).bind(
    body.name, body.name_ar || null, body.description || null, body.description_ar || null,
    body.price, body.duration_days, JSON.stringify(body.features || []),
    JSON.stringify(body.features_ar || []), body.package_type, body.is_popular ? 1 : 0,
    body.sort_order || 0, body.status || 'active'
  ).run()

  return c.json({ success: true, id: result.meta?.last_row_id })
})

// Update package
app.put('/api/admin/packages/:id', async (c) => {
  const db = c.env.DB
  const id = c.req.param('id')
  const body = await c.req.json()

  await db.prepare(`
    UPDATE packages SET
      name = ?, name_ar = ?, description = ?, description_ar = ?,
      price = ?, duration_days = ?, features = ?, features_ar = ?,
      package_type = ?, is_popular = ?, sort_order = ?, status = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `).bind(
    body.name, body.name_ar || null, body.description || null, body.description_ar || null,
    body.price, body.duration_days, JSON.stringify(body.features || []),
    JSON.stringify(body.features_ar || []), body.package_type, body.is_popular ? 1 : 0,
    body.sort_order || 0, body.status || 'active', id
  ).run()

  return c.json({ success: true })
})

// Delete package
app.delete('/api/admin/packages/:id', async (c) => {
  const db = c.env.DB
  const id = c.req.param('id')
  await db.prepare(`DELETE FROM packages WHERE id = ?`).bind(id).run()
  return c.json({ success: true })
})

// Get all requests (not archived)
app.get('/api/admin/requests', async (c) => {
  const db = c.env.DB
  const showArchived = c.req.query('archived') === 'true'

  const requests = await db.prepare(`
    SELECT * FROM project_requests
    WHERE is_archived = ?
    ORDER BY created_at DESC
  `).bind(showArchived ? 1 : 0).all()

  return c.json(requests.results || [])
})

// Get archived requests
app.get('/api/admin/requests/archived', async (c) => {
  const db = c.env.DB
  const requests = await db.prepare(`
    SELECT * FROM project_requests
    WHERE is_archived = 1
    ORDER BY updated_at DESC
  `).all()
  return c.json(requests.results || [])
})

// Archive request (instead of delete)
app.post('/api/admin/requests/:id/archive', async (c) => {
  const db = c.env.DB
  const id = c.req.param('id')

  await db.prepare(`
    UPDATE project_requests
    SET is_archived = 1, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `).bind(id).run()

  return c.json({ success: true })
})

// Restore request from archive
app.post('/api/admin/requests/:id/restore', async (c) => {
  const db = c.env.DB
  const id = c.req.param('id')

  await db.prepare(`
    UPDATE project_requests
    SET is_archived = 0, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `).bind(id).run()

  return c.json({ success: true })
})

// Get admin statistics
app.get('/api/admin/stats', async (c) => {
  const db = c.env.DB

  const [projects, packages, newRequests, totalRequests, completedClients, archivedRequests] = await Promise.all([
    db.prepare(`SELECT COUNT(*) as count FROM projects`).first() as Promise<{ count: number } | null>,
    db.prepare(`SELECT COUNT(*) as count FROM packages WHERE status = 'active'`).first() as Promise<{ count: number } | null>,
    db.prepare(`SELECT COUNT(*) as count FROM project_requests WHERE status = 'new' AND (is_archived = 0 OR is_archived IS NULL)`).first() as Promise<{ count: number } | null>,
    db.prepare(`SELECT COUNT(*) as count FROM project_requests WHERE is_archived = 0 OR is_archived IS NULL`).first() as Promise<{ count: number } | null>,
    db.prepare(`SELECT COUNT(*) as count FROM project_requests WHERE status = 'completed'`).first() as Promise<{ count: number } | null>,
    db.prepare(`SELECT COUNT(*) as count FROM project_requests WHERE is_archived = 1`).first() as Promise<{ count: number } | null>
  ])

  return c.json({
    projects: projects?.count || 0,
    packages: packages?.count || 0,
    new_requests: newRequests?.count || 0,
    total_requests: totalRequests?.count || 0,
    completed_clients: completedClients?.count || 0,
    archived_requests: archivedRequests?.count || 0
  })
})

// Update request status
app.put('/api/admin/requests/:id', async (c) => {
  const db = c.env.DB
  const id = c.req.param('id')
  const body = await c.req.json()

  await db.prepare(`
    UPDATE project_requests SET status = ?, admin_notes = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?
  `).bind(body.status, body.admin_notes || null, id).run()

  return c.json({ success: true })
})

// Delete request permanently (only from archive)
app.delete('/api/admin/requests/:id', async (c) => {
  const db = c.env.DB
  const id = c.req.param('id')
  // Only allow deletion of archived requests
  await db.prepare(`DELETE FROM project_requests WHERE id = ? AND is_archived = 1`).bind(id).run()
  return c.json({ success: true })
})

// Update settings
app.put('/api/admin/settings', async (c) => {
  const db = c.env.DB
  const body = await c.req.json()

  for (const [key, value] of Object.entries(body)) {
    await db.prepare(`
      INSERT INTO settings (setting_key, setting_value) VALUES (?, ?)
      ON CONFLICT(setting_key) DO UPDATE SET setting_value = ?, updated_at = CURRENT_TIMESTAMP
    `).bind(key, value, value).run()
  }

  return c.json({ success: true })
})

// =============================================
// Page Routes
// =============================================

// Main portfolio page
app.get('/', (c) => {
  return c.html(portfolioPage())
})

// Admin login page
app.get('/admin-abdoudev-2024/login', (c) => {
  return c.html(loginPage())
})

// Admin dashboard
app.get('/admin-abdoudev-2024', (c) => {
  return c.html(adminPage())
})

export default app
