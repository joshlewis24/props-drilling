import React, { useState } from 'react';
import EditUserform from './EditUserform';

const DisplayUser = ({ users, setUsers }) => {
  const [editingUser, setEditingUser] = useState(null);

  const handleDelete = (id) => {
    const updatedUsers = users.filter((user) => user.id !== id);
    setUsers(updatedUsers);
  };

  return (
    <div>
      <h1>User List</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} - {user.role}
            <div>
              <button className="edit" onClick={() => setEditingUser(user)}>Edit</button>
              <button className="delete" onClick={() => handleDelete(user.id)}>Delete</button>

            </div>
          </li>
        ))}
      </ul>

      {/* Show Edit form only when editingUser is set */}
      {editingUser && (
        <EditUserform
          user={editingUser}
          setUsers={setUsers}
          onClose={() => setEditingUser(null)}
        />
      )}
    </div>
  );
};

export default DisplayUser;
