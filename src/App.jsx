import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import DisplayUser from './components/DisplayUser';
import AddUserform from './components/AddUserform';


export default function App() {
  const [users, setUsers] = useState([
    { id: 1, name: "Alice", role: "Admin" },
    { id: 2, name: "Bob", role: "Editor" }
  ]);

  return (
    <div>
      <AddUserform users={users} setUsers={setUsers} />
      <DisplayUser users={users} setUsers={setUsers}/>
    </div>
  );
}
