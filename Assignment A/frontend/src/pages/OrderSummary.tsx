import { useNavigate } from 'react-router-dom'
import { generateUpiDeepLink, newOrderId } from '../utils/upi'

export default function OrderSummary() {
  const navigate = useNavigate()

  const merchantVpa = import.meta.env.VITE_MERCHANT_VPA as string
  const merchantName = import.meta.env.VITE_MERCHANT_NAME as string
  const productName = import.meta.env.VITE_PRODUCT_NAME as string
  const productDesc = import.meta.env.VITE_PRODUCT_DESC as string
  const amount = import.meta.env.VITE_AMOUNT as string
  const currency = (import.meta.env.VITE_CURRENCY as string) || 'INR'

  const handlePay = () => {
    const orderId = newOrderId()
    const link = generateUpiDeepLink({
      pa: merchantVpa,
      pn: merchantName,
      am: amount,
      cu: currency,
      tn: orderId
    })
    // Navigate to status page with state
    navigate('/status', {
      state: { orderId, upiLink: link, amount, merchantName }
    })
  }

  return (
    <div className="bg-white shadow rounded-xl p-6 sm:p-8">
      <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">Product</span>
          <span className="font-medium">{productName}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Description</span>
          <span className="font-medium text-right max-w-[60%]">{productDesc}</span>
        </div>
        <div className="flex justify-between border-t pt-2 mt-2">
          <span className="text-gray-600">Amount</span>
          <span className="font-semibold">₹{amount}</span>
        </div>
      </div>
      <button
        onClick={handlePay}
        className="mt-6 inline-flex items-center justify-center w-full rounded-lg bg-black text-white py-3 font-medium hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black"
      >
        Pay via UPI
      </button>
    </div>
  )
}
