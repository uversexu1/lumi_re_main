import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function ProductsPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchProducts() {
      const { data, error } = await supabase
        .from('products')
        .select('*, users(full_name)')
        .order('created_at', { ascending: false })

      if (error) setError(error.message)
      else setProducts(data)
      setLoading(false)
    }
    fetchProducts()
  }, [])

  if (loading) return (
    <main className="min-h-screen flex items-center justify-center">
      <p className="text-stone-400 animate-pulse">Loading collection...</p>
    </main>
  )

  if (error) return (
    <main className="min-h-screen flex items-center justify-center">
      <p className="text-red-400">{error}</p>
    </main>
  )

  return (
    <main className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-light tracking-widest text-stone-800 mb-12 text-center">
        THE COLLECTION
      </h1>

      {products.length === 0 ? (
        <p className="text-center text-stone-400">No products yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map(product => (
            <div key={product.id} className="group cursor-pointer">
              <div className="aspect-[3/4] bg-stone-100 rounded-lg overflow-hidden mb-4">
                {product.image_url ? (
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-stone-300 text-4xl">
                    👗
                  </div>
                )}
              </div>
              <div>
                <p className="text-xs text-stone-400 uppercase tracking-widest mb-1">
                  {product.category || 'Uncategorized'}
                </p>
                <h3 className="text-stone-800 font-medium mb-1">{product.name}</h3>
                <p className="text-stone-500 text-sm mb-2 line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-stone-800 font-semibold">${product.price}</span>
                  <span className="text-xs text-stone-400">
                    {product.stock > 0 ? `${product.stock} left` : 'Out of stock'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
