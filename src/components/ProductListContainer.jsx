import { useEffect, useState } from 'react'
import axios from 'axios'
import Product from './Product'
import ProductForm from './ProductForm'

const ProductListContainer = () => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true)
            setError(null)
            try {
                const response = await axios.get(`${import.meta.env.VITE_API_URL ?? ''}products/`)
                // backend should return { products: [...] } or an array
                const data = response.data
                setProducts(data?.products ?? data ?? [])
            } catch (err) {
                console.error('fetchProducts error', err)
                setError('Error al cargar productos')
            } finally {
                setLoading(false)
            }
        }

        fetchProducts()
    }, [])

    const handleAddProduct = (newProduct) => {
        setProducts((prev) => [newProduct, ...prev])
    }

    const handleDeleteProduct = async (productId) => {
        try {
            await axios.delete(`${import.meta.env.VITE_API_URL ?? ''}products/${productId}`)
            setProducts((prev) => prev.filter((p) => p._id !== productId))
        } catch (err) {
            console.error('delete product error', err)
            // optionally set error state
            setError('No se pudo eliminar el producto')
        }
    }

    return (
        <section className="h-full bg-sky-100 dark:bg-slate-700">
            <div className="h-full px-6 grid gap-8 lg:grid-cols-[1fr_360px]">
                <div className="h-full overflow-auto pr-6">
                    <header className="mb-6">
                        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Productos</h1>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Lista de productos</p>
                    </header>

                    <div className="space-y-4">
                        {loading && <p className="text-sm text-slate-500">Cargando...</p>}
                        {error && <p className="text-sm text-red-600">{error}</p>}
                        {!loading && !error && products.length === 0 && (
                            <p className="text-sm text-slate-500">No hay productos aún.</p>
                        )}

                        {products.map((product) => (
                            <Product key={product._id} product={product} onDelete={handleDeleteProduct} />
                        ))}
                    </div>
                </div>

                <aside className="hidden lg:block h-full">
                    <div className="sticky top-8 bg-white dark:bg-slate-800 p-4 rounded-xl shadow border border-slate-200/50 dark:border-slate-700/50">
                        <p className="text-sm text-slate-500"><ProductForm onAdd={handleAddProduct} /></p>
                    </div>
                </aside>
            </div>
        </section>
    )
}

export default ProductListContainer
