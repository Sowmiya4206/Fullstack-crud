const ViewTable=(props)=>{
    return(
        <div>
            <h5>List of users</h5>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Password</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {props.data.length>0?(props.data.map((user)=>(
                        <tr key={user.id}>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{user.password}</td>
                        <td>
                            <button>Edit</button>
                            <button onClick={()=>props.delete(user.id)}>Delete</button></td>
                    </tr>
                    ))):(<p>No data</p>)}
                    
                </tbody>
            </table>
        </div>
    )
}
export default ViewTable