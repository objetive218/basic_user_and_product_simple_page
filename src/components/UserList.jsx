import User from "./User";

const UserList = ({ users, onDelete }) => {
    if (!users.length) {
        return <p className="text-sm text-slate-500 dark:text-slate-400">No hay usuarios aún.</p>;
    }

    return (
        <div className="flex flex-col gap-4">
            {users.map((user) => (
                <User key={user._id} user={user} onDelete={onDelete} />
            ))}
        </div>
    );
}

export default UserList;
