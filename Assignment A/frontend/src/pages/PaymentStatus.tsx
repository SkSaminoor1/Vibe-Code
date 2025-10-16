import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useSmsSimulation } from '../state/useSmsSimulation'
import { confirmPayment } from '../services/api'

type LocationState = {
  orderId: string
  upiLink: string
  amount: string
  merchantName: string
}

export default function PaymentStatus() {
  const navigate = useNavigate()
  const location = useLocation()
  const state = location.state as LocationState | null

  const [status, setStatus] = useState<'idle' | 'waiting' | 'success' | 'failed'>('waiting')
  const [message, setMessage] = useState<string>('Waiting for confirmation…')

  const apiBase = import.meta.env.VITE_API_BASE_URL as string

  // Auto redirect to UPI app when page mounts
  useEffect(() => {
    if (!state) return
    const timer = setTimeout(() => {
      window.location.href = state.upiLink
    }, 500)
    return () => clearTimeout(timer)
  }, [state])

  // SMS simulation (optional bonus)
  const simulatedSms = useSmsSimulation({
    amount: state?.amount || '0',
    merchantName: state?.merchantName || 'Merchant'
  })

  useEffect(() => {
    if (simulatedSms?.success) {
      setStatus('success')
      setMessage(simulatedSms.message)
    }
  }, [simulatedSms])

  // Manual confirm
  const onConfirm = async () => {
    if (!state) return
    setMessage('Checking payment status…')
    try {
      const res = await confirmPayment(apiBase, {
        orderId: state.orderId,
        amount: state.amount,
        merchantName: state.merchantName
      })
      if (res.status === 'success') {
        setStatus('success')
        setMessage('Payment confirmed!')
      } else {
        setStatus('failed')
        setMessage('Payment failed. Please try again.')
      }
    } catch (e) {
      console.error('Confirm error', e)
      setStatus('failed')
      setMessage('Error confirming payment. Please try again.')
    }
  }

  const badge = useMemo(() => {
    if (status === 'waiting') return (
      <span className="inline-flex items-center rounded-full bg-yellow-100 text-yellow-800 px-3 py-1 text-xs font-medium">
        Waiting
      </span>
    )
    if (status === 'success') return (
      <span className="inline-flex items-center rounded-full bg-green-100 text-green-800 px-3 py-1 text-xs font-medium">
        Success
      </span>
    )
    if (status === 'failed') return (
      <span className="inline-flex items-center rounded-full bg-red-100 text-red-800 px-3 py-1 text-xs font-medium">
        Failed
      </span>
    )
    return null
  }, [status])

  if (!state) {
    return (
      <div className="bg-white shadow rounded-xl p-6">
        <p className="text-gray-600 mb-4">No order in progress.</p>
        <button
          onClick={() => navigate('/')}
          className="rounded-lg bg-black text-white px-4 py-2"
        >
          Go to Order
        </button>
      </div>
    )
  }

  return (
    <div className="bg-white shadow rounded-xl p-6 sm:p-8">
      <div className="flex items-start justify-between">
        <h2 className="text-xl font-semibold">Payment Status</h2>
        {badge}
      </div>
      <p className="text-sm text-gray-600 mt-2">Order ID: {state.orderId}</p>

      <div className="mt-4 p-4 rounded-lg border bg-gray-50">
        <p className={`text-gray-800 ${status === 'waiting' ? 'pulse' : ''}`}>{message}</p>
      </div>

      <div className="mt-6 grid sm:grid-cols-2 gap-3">
        <button
          onClick={onConfirm}
          className="rounded-lg bg-black text-white px-4 py-3 font-medium hover:bg-gray-800"
        >
          Confirm Payment
        </button>
        <button
          onClick={() => navigate('/')}
          className="rounded-lg bg-white border px-4 py-3 font-medium hover:bg-gray-100"
        >
          Back to Order
        </button>
      </div>

      {status === 'success' && (
        <div className="mt-6 p-4 rounded-lg bg-green-50 border border-green-200">
          <p className="text-green-800 font-medium">🎉 Payment Successful!</p>
          <p className="text-green-700 text-sm mt-1">Thank you for your purchase.</p>
        </div>
      )}

      {status === 'failed' && (
        <div className="mt-6 p-4 rounded-lg bg-red-50 border border-red-200">
          <p className="text-red-800 font-medium">❌ Payment Failed.</p>
          <p className="text-red-700 text-sm mt-1">Please retry the payment.</p>
        </div>
      )}
    </div>
  )
}
