import { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import './App.css';

function Home() {
  return (
    <div>
      <h1>Home</h1>
      <Link to="/users">Go to Users</Link>
    </div>
  );
}

function Users() {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    fetch('http://localhost:3000/users')
      .then(res => res.json())
      .then(setUsers)
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>Users</h1>
      <Link to="/">Go to Home</Link>
      <ul>
        {users.map((u, i) => <li key={i}>{JSON.stringify(u)}</li>)}
      </ul>
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
      </Routes>
    </div>
  );
}

export default App;
