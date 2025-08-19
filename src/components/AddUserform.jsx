import React,{useState} from 'react'

const AddUserform = ({users,setUsers}) => {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');

  const handleSubmit = (e) => {
  e.preventDefault();
  const newUser = { id: Date.now(), name, role }; // ✅ unique id
  setUsers([...users, newUser]);
  setName('');
  setRole('');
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
      <button type="submit">Add User</button>
    </form>
  )
}

export default AddUserform