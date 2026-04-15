import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function Navbar() {
  const { user, profile, signOut } = useAuth()
  const navigate = useNavigate()

  async function handleSignOut() {
    await signOut()
    navigate('/')
  }

  return (
    <nav className="border-b border-stone-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="font-display text-2xl tracking-widest text-stone-800">
          LUMIÈRE
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium text-stone-600">
          <Link to="/products" className="hover:text-stone-900 transition-colors">Shop</Link>

          {user ? (
            <>
              {profile?.role === 'seller' && (
                <Link to="/dashboard" className="hover:text-stone-900 transition-colors">Dashboard</Link>
              )}
              <button
                onClick={handleSignOut}
                className="hover:text-stone-900 transition-colors"
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-stone-900 transition-colors">Login</Link>
              <Link
                to="/register"
                className="bg-stone-800 text-white px-4 py-2 rounded-full hover:bg-stone-700 transition-colors"
              >
                Join
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
