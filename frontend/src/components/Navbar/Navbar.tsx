import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import './Navbar.css';

export default function Navbar() {
    const { isAuthenticated, logout } = useAuthStore();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav>
            <div className="nav-group">
                <Link to="/">Home</Link>
                <Link to="/users">Users</Link>
            </div>

            <div className="nav-group">
                {isAuthenticated ? (
                    <>
                        <Link to="/profile">Profile</Link>
                        <button onClick={handleLogout} className="nav-btn">Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
}
