import React, { useEffect, useState } from 'react';
import { getAllUsers, deleteUser } from '../api';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);

  const token = localStorage.getItem('token'); // Admin token

  useEffect(() => {
    const fetchUsers = async () => {
      const data = await getAllUsers(token);
      setUsers(data);
    };
    fetchUsers();
  }, [token]);

  const handleDelete = async (id) => {
    const res = await deleteUser(id, token);
    setUsers(res.remainingUsers || []);
    alert(res.message);
  };

  return (
    <div>
      <h2>Admin Dashboard - Users</h2>
      <ul>
        {users.map((u) => (
          <li key={u._id}>
            {u.name} ({u.email}) - {u.role}
            <button onClick={() => handleDelete(u._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminDashboard;
