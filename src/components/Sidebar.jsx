import React from "react";

const Sidebar = ({ selected, onSelect }) => {
    return (
        <nav className="w-56 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 p-4 h-full overflow-auto">
            <ul className="space-y-2">
                <li>
                    <button
                        onClick={() => onSelect("users")}
                        className={
                            "w-full text-left px-3 py-2 rounded-md transition " +
                            (selected === "users"
                                ? "bg-sky-100 text-sky-700 dark:bg-sky-800/30 dark:text-white font-semibold"
                                : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/40")
                        }
                    >
                        Usuarios
                    </button>
                </li>
                <li>
                    <button
                        onClick={() => onSelect("products")}
                        className={
                            "w-full text-left px-3 py-2 rounded-md transition " +
                            (selected === "products"
                                ? "bg-sky-100 text-sky-700 dark:bg-sky-800/30 dark:text-white font-semibold"
                                : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/40")
                        }
                    >
                        Productos
                    </button>
                </li>
            </ul>
        </nav>
    );
};

export default Sidebar;