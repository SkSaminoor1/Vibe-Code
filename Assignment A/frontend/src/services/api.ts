export async function confirmPayment(apiBase: string, body: {
  orderId: string
  amount: string
  merchantName: string
}) {
  const res = await fetch(`${apiBase}/api/confirm-payment`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`)
  }
  return res.json() as Promise<{ status: 'success' | 'failed'; reference: string }>
}
