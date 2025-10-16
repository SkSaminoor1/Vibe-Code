import { Routes, Route, Navigate } from 'react-router-dom'
import OrderSummary from './pages/OrderSummary.tsx'
import PaymentStatus from './pages/PaymentStatus.tsx'

export default function App() {
  return (
    <div className="min-h-screen text-gray-900">
      <div className="max-w-2xl mx-auto p-4 sm:p-6">
        <div className="rounded-2xl bg-white/80 backdrop-blur-sm shadow-lg">
          <div className="px-6 sm:px-8 py-6">
            <header className="pb-4">
              <h1 className="text-2xl font-bold">UPI Payment Demo</h1>
              <p className="text-sm text-gray-600">React + Tailwind + Express</p>
            </header>
            <Routes>
              <Route path="/" element={<OrderSummary />} />
              <Route path="/status" element={<PaymentStatus />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  )
}


