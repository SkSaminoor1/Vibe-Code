import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173'

app.use(cors({ origin: CORS_ORIGIN }))
app.use(express.json())

app.get('/api/health', (_, res) => {
  res.json({ ok: true, time: new Date().toISOString() })
})

app.post('/api/confirm-payment', async (req, res) => {
  const { orderId, amount, merchantName } = req.body || {}
  const merchantVpa = process.env.MERCHANT_VPA || 'merchant@upi'
  const merchantDisplay = process.env.MERCHANT_NAME || merchantName || 'Merchant'

  console.log('[confirm-payment] request', { orderId, amount, merchantName })

  // Simulate processing delay 700–1500ms
  const delay = 700 + Math.floor(Math.random() * 800)
  await new Promise((r) => setTimeout(r, delay))

  const success = Math.random() > 0.4 // 60% success rate
  const reference = `REF${Date.now().toString().slice(-8)}`

  if (success) {
    console.log('[confirm-payment] SUCCESS', { orderId, reference, merchantVpa, merchantDisplay, amount })
    return res.json({ status: 'success', reference })
  } else {
    console.log('[confirm-payment] FAILED', { orderId, reference, merchantVpa, merchantDisplay, amount })
    return res.json({ status: 'failed', reference })
  }
})

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`)
  console.log(`CORS origin: ${CORS_ORIGIN}`)
})
