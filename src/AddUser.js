import { useState } from "react"

const AddUser=(props)=>{
    const initialState={id:null, name: "",email: "", password: ""}
    const [adduser, setAdduser]=useState(initialState)
    const handleInputCahnge=(event)=>{
        const {name,value}=event.target
        setAdduser({...adduser, [name]:value})
    }
    const handleSubmit=(event)=>{
        event.preventDefault();
        if(!adduser.name || !adduser.email || !adduser.password) return;
        props.add(adduser)
        setAdduser(initialState)
    }
    return(
        <div>
            <h5>Create  a new User</h5>
            <form onSubmit={handleSubmit}>
                <label>Name:</label>
                <input type="text" name="name" onChange={handleInputCahnge} value={adduser.name} /> <br/>
                <label>Email:</label>
                <input type="email" name="email" onChange={handleInputCahnge} value={adduser.email} /> <br/>
                <label>Password:</label>
                <input type="password" name="password" onChange={handleInputCahnge} value={adduser.password} /> <br/>
                <button type="Submit">Add User</button>
            </form>
        </div>
    )
}
export default AddUser