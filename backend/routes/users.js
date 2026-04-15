import { Router } from 'express'
import { supabaseAdmin } from '../lib/supabaseAdmin.js'
import { requireAuth } from '../middleware/authMiddleware.js'

const router = Router()

// GET /api/users/profile — own profile
router.get('/profile', requireAuth, async (req, res) => {
  const { data, error } = await supabaseAdmin
    .from('users')
    .select('*')
    .eq('id', req.user.id)
    .single()

  if (error) return res.status(404).json({ error: 'Profile not found' })
  res.json(data)
})

// PUT /api/users/profile — update own profile
router.put('/profile', requireAuth, async (req, res) => {
  const { full_name } = req.body

  const { data, error } = await supabaseAdmin
    .from('users')
    .update({ full_name })
    .eq('id', req.user.id)
    .select()
    .single()

  if (error) return res.status(400).json({ error: error.message })
  res.json(data)
})

export default router
