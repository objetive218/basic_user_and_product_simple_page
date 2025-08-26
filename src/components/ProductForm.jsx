import { useState } from "react";
import axios from "axios";

const ProductForm = ({ onAdd }) => {
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        available: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        if (!formData.name || !formData.description || !formData.price || !formData.available) {
            setError("Completa todos los campos.");
            return;
        }

        setLoading(true);

        try {
            const response = await axios.post(`${import.meta.env.VITE_API_URL ?? ""}products/`, formData);
            if (response?.data?.product) {
                onAdd?.(response.data.product);
                setFormData({ name: "", description: "", price: "", available: "" });
            } else {
                setError("No se pudo crear el producto.");
            }
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.error ?? "Error de red");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div>
            <h3 className="text-sm font-medium text-slate-900 dark:text-white mb-3">Crear Producto</h3>

            <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                    <label className="sr-only" htmlFor="name">Nombre</label>
                    <input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Nombre"
                        className="block w-full px-3 py-2 text-sm rounded-md bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 placeholder-slate-400 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                </div>

                <div>
                    <label className="sr-only" htmlFor="description">Descripción</label>
                    <input
                        id="description"
                        name="description"
                        type="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Descripción"
                        className="block w-full px-3 py-2 text-sm rounded-md bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 placeholder-slate-400 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                </div>

                <div>
                    <label className="sr-only" htmlFor="price">Precio</label>
                    <input
                        id="price"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        placeholder="Precio"
                        className="block w-full px-3 py-2 text-sm rounded-md bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 placeholder-slate-400 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                </div>

                <div>
                    <label className="sr-only" htmlFor="available">Disponible</label>
                    <input
                        id="available"
                        name="available"
                        type="available"
                        value={formData.available}
                        onChange={handleChange}
                        placeholder="Disponible"
                        className="block w-full px-3 py-2 text-sm rounded-md bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 placeholder-slate-400 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                </div>

                {error && <p className="text-xs text-red-600">{error}</p>}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex justify-center items-center px-3 py-2 bg-sky-600 hover:bg-sky-700 disabled:opacity-60 text-white text-sm font-medium rounded-md transition"
                >
                    {loading ? "Creando..." : "Crear Producto"}
                </button>
            </form>
        </div>
    );
}

export default ProductForm;
