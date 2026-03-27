import logo from './logo.svg';
import './App.css';
import ViewTable from './ViewTable';
import AddUser from './AddUser';
import { useState } from 'react';

function App() {
  const userdata=[
    {id:1, name:"a", email:"a@gmail.com", password:"a@123"},
    {id:2, name:"b", email:"b@gmail.com", password:"b@123"},
    {id:3, name:"c", email:"c@gmail.com", password:"c@123"}
  ]
  const [users, setUsers]=useState(userdata)
  const adduser=(user)=>{
    user.id=users.length+1;
    setUsers([...users, user])
  }
  const deleteUser=()=>{
    setUsers(users.filter({users}=>user.id))
  }
  return (
    <div className="App">
      <h3>CRUD OPERATIONS</h3>
      <h4>Add user</h4>
      <AddUser add={adduser}/>
      <h4>View user</h4>
      <ViewTable data={users} delete={deleteUser}/>
      
    </div>
  );
}

export default App;
