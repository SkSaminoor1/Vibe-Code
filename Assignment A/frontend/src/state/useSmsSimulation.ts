import { useEffect, useState } from 'react'

export function useSmsSimulation({ amount, merchantName }: { amount: string; merchantName: string }) {
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null)

  useEffect(() => {
    const delay = 3000 + Math.floor(Math.random() * 2000) // 3–5 seconds
    const timer = setTimeout(() => {
      const msg = `Your UPI payment of ₹${amount} to ${merchantName} was successful.`
      setResult({ success: true, message: msg })
    }, delay)
    return () => clearTimeout(timer)
  }, [amount, merchantName])

  return result
}
