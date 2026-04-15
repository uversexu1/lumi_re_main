import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function RegisterPage() {
  const { signUp } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '', fullName: '', role: 'customer' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const { error } = await signUp(form)
    if (error) setError(error.message)
    else navigate('/')
    setLoading(false)
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <h2 className="text-3xl font-light text-stone-800 mb-2 text-center">Create Account</h2>
        <p className="text-stone-500 text-sm text-center mb-8">Join Lumière as a customer or seller</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <input
            type="text"
            placeholder="Full Name"
            value={form.fullName}
            onChange={e => setForm(p => ({ ...p, fullName: e.target.value }))}
            required
            className="w-full border border-stone-300 rounded-lg px-4 py-3 focus:outline-none focus:border-stone-600"
          />
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
            required
            className="w-full border border-stone-300 rounded-lg px-4 py-3 focus:outline-none focus:border-stone-600"
          />
          <input
            type="password"
            placeholder="Password (min 6 characters)"
            value={form.password}
            onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
            required
            minLength={6}
            className="w-full border border-stone-300 rounded-lg px-4 py-3 focus:outline-none focus:border-stone-600"
          />

          {/* Role Selection */}
          <div className="grid grid-cols-2 gap-3">
            {['customer', 'seller'].map(r => (
              <button
                key={r}
                type="button"
                onClick={() => setForm(p => ({ ...p, role: r }))}
                className={`py-3 rounded-lg border capitalize text-sm font-medium transition-colors ${
                  form.role === r
                    ? 'bg-stone-800 text-white border-stone-800'
                    : 'border-stone-300 text-stone-600 hover:border-stone-500'
                }`}
              >
                {r === 'customer' ? '🛍 Customer' : '🏪 Seller'}
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-stone-800 text-white py-3 rounded-lg hover:bg-stone-700 transition-colors disabled:opacity-60"
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-stone-500 mt-6 text-sm">
          Already have an account?{' '}
          <Link to="/login" className="text-stone-800 underline">Sign in</Link>
        </p>
      </div>
    </main>
  )
}
