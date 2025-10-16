export function generateUpiDeepLink(params: {
  pa: string // VPA
  pn: string // Merchant Name
  am: string // Amount
  cu: string // Currency
  tn: string // Transaction note / order id
}) {
  const q = new URLSearchParams({
    pa: params.pa,
    pn: params.pn,
    am: params.am,
    cu: params.cu,
    tn: params.tn,
  })
  return `upi://pay?${q.toString()}`
}

export function newOrderId() {
  const prefix = (import.meta as any).env?.VITE_ORDER_PREFIX || 'ORDER'
  const ts = Date.now().toString().slice(-6)
  const rnd = Math.floor(Math.random() * 1000).toString().padStart(3, '0')
  return `${prefix}${ts}${rnd}`
}
