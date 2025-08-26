import { useEffect, useState } from 'react'
import UserForm from '../components/UserForm'
import UserList from '../components/UserList'
import axios from 'axios';

const UserListContainer = () => {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const fetchUsers = async () => {
            const response = await axios.get(`${import.meta.env.VITE_API_URL}users/`);
            console.log(response.data.user);
            setUsers(response.data.user);
        };
        fetchUsers();
    }, []);

    const handleAddUser = (newUser) => {
        setUsers([...users, newUser]);
    }

    const handleDeleteUser = async (userId) => {
        await axios.delete(`${import.meta.env.VITE_API_URL}users/${userId}`)
        setUsers(users.filter(user => user._id !== userId))
    }

    return (
        <section className="h-full bg-sky-100 dark:bg-slate-700">
            <div className="h-full px-6 grid gap-8 lg:grid-cols-[1fr_360px]">
                <div className="h-full overflow-auto pr-6">
                    <header className="mb-6">
                        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Usuarios</h1>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Lista de usuarios</p>
                    </header>

                    <div className="space-y-4">
                        <UserList users={users} onDelete={handleDeleteUser} />
                    </div>
                </div>

                <aside className="hidden lg:block h-full">
                    <div className="sticky top-8 bg-white dark:bg-slate-800 p-4 rounded-xl shadow border border-slate-200/50 dark:border-slate-700/50">
                        <UserForm onAdd={handleAddUser} />
                    </div>
                </aside>
            </div>
        </section>
    );
}

export default UserListContainer;
