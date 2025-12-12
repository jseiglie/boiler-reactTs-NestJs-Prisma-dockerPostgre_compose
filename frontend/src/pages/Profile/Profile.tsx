import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import './Profile.css';

export default function Profile() {
    const { user, logout } = useAuthStore();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!user) {
        // In a real app we'd redirect or show loading, but here we show a fallback
        return <div className="profile-container">Please log in.</div>;
    }

    return (
        <div className="profile-container">
            <h2>User Profile</h2>
            <div className="profile-info">
                <p><strong>Name:</strong> {user.name}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>ID:</strong> {user.id}</p>
            </div>
            <button onClick={handleLogout} className="logout-btn">
                Logout
            </button>
        </div>
    );
}
