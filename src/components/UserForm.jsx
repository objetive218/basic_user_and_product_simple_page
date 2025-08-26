import { useState } from "react";
import axios from "axios";

const UserForm = ({ onAdd }) => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        userName: "",
        password: ""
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

        if (!formData.name || !formData.email || !formData.userName || !formData.password) {
            setError("Completa todos los campos.");
            return;
        }

        setLoading(true);

        try {
            const response = await axios.post(`${import.meta.env.VITE_API_URL ?? ""}users/`, formData);
            if (response?.data?.user) {
                onAdd?.(response.data.user);
                setFormData({ name: "", email: "", userName: "", password: "" });
            } else {
                setError("No se pudo crear el usuario.");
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
            <h3 className="text-sm font-medium text-slate-900 dark:text-white mb-3">Crear usuario</h3>

            <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                    <label className="sr-only" htmlFor="name">Name</label>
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
                    <label className="sr-only" htmlFor="email">Email</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email"
                        className="block w-full px-3 py-2 text-sm rounded-md bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 placeholder-slate-400 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                </div>

                <div>
                    <label className="sr-only" htmlFor="userName">Username</label>
                    <input
                        id="userName"
                        name="userName"
                        value={formData.userName}
                        onChange={handleChange}
                        placeholder="Username"
                        className="block w-full px-3 py-2 text-sm rounded-md bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 placeholder-slate-400 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                </div>

                <div>
                    <label className="sr-only" htmlFor="password">Password</label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Password"
                        className="block w-full px-3 py-2 text-sm rounded-md bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 placeholder-slate-400 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                </div>

                {error && <p className="text-xs text-red-600">{error}</p>}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex justify-center items-center px-3 py-2 bg-sky-600 hover:bg-sky-700 disabled:opacity-60 text-white text-sm font-medium rounded-md transition"
                >
                    {loading ? "Creando..." : "Crear usuario"}
                </button>
            </form>
        </div>
    );
}

export default UserForm;
