const Product = ({ product, onDelete }) => {
    return (
        <article className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 transition-transform hover:-translate-y-0.5">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{product.name}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{product.description}</p>
                    <p className="text-xs text-slate-400 mt-2">{product.price}</p>
                    <p className="text-xs text-slate-400 mt-2">{product.available ? "Disponible" : "No disponible"}</p>
                </div>

                <div className="flex flex-col items-end gap-2">
                    <button
                        className="text-sm text-red-600 hover:text-red-800"
                        onClick={() => onDelete?.(product._id)}
                    >
                        Eliminar
                    </button>
                </div>
            </div>
        </article>
    );
}

export default Product;
