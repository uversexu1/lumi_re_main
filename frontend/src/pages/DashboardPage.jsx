import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../context/AuthContext'

const EMPTY_FORM = { name: '', description: '', price: '', category: '', stock: '', image_url: '' }

export default function DashboardPage() {
  const { user, profile } = useAuth()
  const [products, setProducts] = useState([])
  const [form, setForm] = useState(EMPTY_FORM)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => { fetchMyProducts() }, [])

  async function fetchMyProducts() {
    const { data } = await supabase
      .from('products')
      .select('*')
      .eq('seller_id', user.id)
      .order('created_at', { ascending: false })
    setProducts(data || [])
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    const payload = {
      ...form,
      price: parseFloat(form.price),
      stock: parseInt(form.stock),
      seller_id: user.id,
    }

    let error
    if (editingId) {
      ;({ error } = await supabase.from('products').update(payload).eq('id', editingId))
    } else {
      ;({ error } = await supabase.from('products').insert(payload))
    }

    if (error) setMessage(`Error: ${error.message}`)
    else {
      setMessage(editingId ? 'Product updated!' : 'Product added!')
      setForm(EMPTY_FORM)
      setEditingId(null)
      fetchMyProducts()
    }
    setLoading(false)
  }

  async function handleDelete(id) {
    if (!confirm('Delete this product?')) return
    await supabase.from('products').delete().eq('id', id)
    fetchMyProducts()
  }

  function startEdit(product) {
    setEditingId(product.id)
    setForm({
      name: product.name,
      description: product.description || '',
      price: product.price,
      category: product.category || '',
      stock: product.stock,
      image_url: product.image_url || '',
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-light text-stone-800 mb-2">Seller Dashboard</h1>
      <p className="text-stone-500 mb-10">Welcome, {profile?.full_name}</p>

      {/* Form */}
      <section className="bg-white border border-stone-200 rounded-2xl p-8 mb-12">
        <h2 className="text-xl font-medium text-stone-700 mb-6">
          {editingId ? 'Edit Product' : 'Add New Product'}
        </h2>

        {message && (
          <p className={`mb-4 text-sm ${message.startsWith('Error') ? 'text-red-500' : 'text-green-600'}`}>
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { key: 'name', label: 'Product Name', type: 'text', required: true },
            { key: 'price', label: 'Price ($)', type: 'number', required: true },
            { key: 'category', label: 'Category', type: 'text' },
            { key: 'stock', label: 'Stock Quantity', type: 'number' },
            { key: 'image_url', label: 'Image URL', type: 'url' },
          ].map(({ key, label, type, required }) => (
            <div key={key}>
              <label className="block text-xs text-stone-500 mb-1 uppercase tracking-wide">{label}</label>
              <input
                type={type}
                value={form[key]}
                onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
                required={required}
                className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-stone-500"
              />
            </div>
          ))}

          <div className="sm:col-span-2">
            <label className="block text-xs text-stone-500 mb-1 uppercase tracking-wide">Description</label>
            <textarea
              value={form.description}
              onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
              rows={3}
              className="w-full border border-stone-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-stone-500 resize-none"
            />
          </div>

          <div className="sm:col-span-2 flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="bg-stone-800 text-white px-6 py-2 rounded-lg text-sm hover:bg-stone-700 transition-colors disabled:opacity-60"
            >
              {loading ? 'Saving...' : editingId ? 'Update Product' : 'Add Product'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => { setEditingId(null); setForm(EMPTY_FORM) }}
                className="border border-stone-300 text-stone-600 px-6 py-2 rounded-lg text-sm hover:bg-stone-50"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      {/* Products List */}
      <section>
        <h2 className="text-xl font-medium text-stone-700 mb-6">My Products ({products.length})</h2>
        {products.length === 0 ? (
          <p className="text-stone-400">No products yet. Add your first product above.</p>
        ) : (
          <div className="space-y-4">
            {products.map(p => (
              <div key={p.id} className="flex items-center gap-4 bg-white border border-stone-200 rounded-xl p-4">
                <div className="w-16 h-16 bg-stone-100 rounded-lg overflow-hidden flex-shrink-0">
                  {p.image_url
                    ? <img src={p.image_url} alt={p.name} className="w-full h-full object-cover" />
                    : <div className="w-full h-full flex items-center justify-center text-2xl">👗</div>
                  }
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-stone-800 truncate">{p.name}</h3>
                  <p className="text-sm text-stone-400">{p.category} · {p.stock} in stock</p>
                </div>
                <span className="font-semibold text-stone-700">${p.price}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => startEdit(p)}
                    className="text-xs border border-stone-300 text-stone-600 px-3 py-1 rounded-lg hover:bg-stone-50"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="text-xs border border-red-200 text-red-400 px-3 py-1 rounded-lg hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
