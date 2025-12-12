import { useUsers } from '../../hooks/useUsers';
import './Users.css';

export default function Users() {
    const { data: users, isLoading, isError, error } = useUsers();

    if (isLoading) return <div>Loading...</div>;
    if (isError) return <div>Error: {error.message}</div>;

    return (
        <div className="users-container">
            <h1>Users</h1>
            <ul>
                {users?.map((u) => <li key={u.id}>{u.email}</li>)}
            </ul>
        </div>
    );
}
