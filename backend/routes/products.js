import { Router } from 'express'
import { supabaseAdmin } from '../lib/supabaseAdmin.js'
import { requireAuth, requireSeller } from '../middleware/authMiddleware.js'

const router = Router()

// GET /api/products — public
router.get('/', async (req, res) => {
  const { category, limit = 20, offset = 0 } = req.query

  let query = supabaseAdmin
    .from('products')
    .select('*, users(full_name)')
    .order('created_at', { ascending: false })
    .range(Number(offset), Number(offset) + Number(limit) - 1)

  if (category) query = query.eq('category', category)

  const { data, error } = await query
  if (error) return res.status(500).json({ error: error.message })
  res.json(data)
})

// GET /api/products/:id — public
router.get('/:id', async (req, res) => {
  const { data, error } = await supabaseAdmin
    .from('products')
    .select('*, users(full_name)')
    .eq('id', req.params.id)
    .single()

  if (error) return res.status(404).json({ error: 'Product not found' })
  res.json(data)
})

// POST /api/products — sellers only
router.post('/', requireSeller, async (req, res) => {
  const { name, description, price, image_url, category, stock } = req.body

  if (!name || !price) {
    return res.status(400).json({ error: 'name and price are required' })
  }

  const { data, error } = await supabaseAdmin
    .from('products')
    .insert({ name, description, price, image_url, category, stock, seller_id: req.user.id })
    .select()
    .single()

  if (error) return res.status(400).json({ error: error.message })
  res.status(201).json(data)
})

// PUT /api/products/:id — seller owner only
router.put('/:id', requireSeller, async (req, res) => {
  const { name, description, price, image_url, category, stock } = req.body

  // Verify ownership first
  const { data: existing } = await supabaseAdmin
    .from('products')
    .select('seller_id')
    .eq('id', req.params.id)
    .single()

  if (!existing || existing.seller_id !== req.user.id) {
    return res.status(403).json({ error: 'Not authorized to update this product' })
  }

  const { data, error } = await supabaseAdmin
    .from('products')
    .update({ name, description, price, image_url, category, stock })
    .eq('id', req.params.id)
    .select()
    .single()

  if (error) return res.status(400).json({ error: error.message })
  res.json(data)
})

// DELETE /api/products/:id — seller owner only
router.delete('/:id', requireSeller, async (req, res) => {
  const { data: existing } = await supabaseAdmin
    .from('products')
    .select('seller_id')
    .eq('id', req.params.id)
    .single()

  if (!existing || existing.seller_id !== req.user.id) {
    return res.status(403).json({ error: 'Not authorized to delete this product' })
  }

  const { error } = await supabaseAdmin
    .from('products')
    .delete()
    .eq('id', req.params.id)

  if (error) return res.status(400).json({ error: error.message })
  res.json({ message: 'Product deleted' })
})

export default router
