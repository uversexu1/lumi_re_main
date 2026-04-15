import { Router } from 'express'
import { supabaseAdmin } from '../lib/supabaseAdmin.js'
import { requireAuth } from '../middleware/authMiddleware.js'

const router = Router()

// POST /api/auth/register
router.post('/register', async (req, res) => {
  const { email, password, fullName, role } = req.body

  if (!email || !password || !fullName) {
    return res.status(400).json({ error: 'email, password, and fullName are required' })
  }

  if (!['customer', 'seller'].includes(role)) {
    return res.status(400).json({ error: 'role must be customer or seller' })
  }

  const { data, error } = await supabaseAdmin.auth.admin.createUser({
    email,
    password,
    user_metadata: { full_name: fullName, role },
    email_confirm: true,
  })

  if (error) return res.status(400).json({ error: error.message })

  res.status(201).json({ message: 'User created successfully', userId: data.user.id })
})

// GET /api/auth/me
router.get('/me', requireAuth, async (req, res) => {
  const { data: profile } = await supabaseAdmin
    .from('users')
    .select('*')
    .eq('id', req.user.id)
    .single()

  res.json({ user: req.user, profile })
})

export default router
