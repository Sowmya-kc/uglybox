const router = require('express').Router()
const { createClient } = require('@supabase/supabase-js')

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
)

// GET all orders
router.get('/', async (req, res) => {
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) return res.status(500).json({ error })
  res.json(data)
})

// POST — place new order
router.post('/', async (req, res) => {
  const { data, error } = await supabase
    .from('orders')
    .insert([req.body])
  if (error) return res.status(500).json({ error })
  res.json({ success: true, data })
})

// PATCH — update order status
router.patch('/:id', async (req, res) => {
  const { data, error } = await supabase
    .from('orders')
    .update(req.body)
    .eq('id', req.params.id)
  if (error) return res.status(500).json({ error })
  res.json({ success: true, data })
})

module.exports = router