const router = require('express').Router()
const { createClient } = require('@supabase/supabase-js')

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
)

// GET all farmers
router.get('/', async (req, res) => {
  const { data, error } = await supabase
    .from('farmers')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) return res.status(500).json({ error })
  res.json(data)
})

// POST — register new farmer
router.post('/', async (req, res) => {
  const { data, error } = await supabase
    .from('farmers')
    .insert([req.body])

  if (error) return res.status(500).json({ error })
  res.json({ success: true, data })
})

// PATCH — update farmer status
router.patch('/:id', async (req, res) => {
  const { data, error } = await supabase
    .from('farmers')
    .update(req.body)
    .eq('id', req.params.id)

  if (error) return res.status(500).json({ error })
  res.json({ success: true, data })
})

module.exports = router