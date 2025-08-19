import React, { useState } from 'react';

const EditUserform = ({ user, setUsers, onClose }) => {
  const [name, setName] = useState(user.name);
  const [role, setRole] = useState(user.role);

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedUser = { ...user, name, role };

    setUsers((prevUsers) =>
      prevUsers.map((u) => (u.id === user.id ? updatedUser : u))
    );

    onClose(); // close form after updating
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
        required
      />
      <button type="submit">Update User</button>
      <button type="button" className="cancel" onClick={onClose}>Cancel</button>

    </form>
  );
};

export default EditUserform;
