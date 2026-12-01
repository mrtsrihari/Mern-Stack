import React, { useState } from 'react'

function Registration() {

    const[formdata,setformdata]=useState({
        username:'',
        email:'',
        number:''
    })

    // console.log(formdata);

    const[users,setUsers]=useState([])
    // console.log(users); 

    function handlechange(e){
        setformdata({
            ...formdata,
            [e.target.name] : e.target.value
            //username:'vishnu'
        })
        
    }

    function handlesubmit(e){
        e.preventDefault();
        setUsers([...users,formdata])
        setformdata({
            username:'',
            email:'',
            number:''
        })
    }

    function handleremove(index){
        setUsers(users.filter((user, i) => i !== index))
    }

    function handleedit(index){
        setformdata(users[index])
    }


  return (
    <>
        <h2>Registration</h2>
        <form action="" onSubmit={handlesubmit}>
            <input type="text" 
            name='username' 
            value={formdata.username}
            onChange={handlechange}
            placeholder='Enter username'/>
            <br />

            <input type="text" 
            name='email' 
            value={formdata.email}
            onChange={handlechange}
            placeholder='Enter email'/>
            <br />

            <input type="text" 
            name='number' 
            value={formdata.number}
            onChange={handlechange}
            placeholder='Enter Number'/>
            <br />
            <br />

            <button type='submit'>Submit</button>
            <br />

        </form>

        <br />

        <table border="2">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Number</th>
                    <th>Changes</th>
                </tr>
            </thead>
            <tbody>
                {users.map((user, i) => (
                    <tr key={i}>
                        <td>{user.username}</td>
                        <td>{user.email}</td>
                        <td>{user.number}</td>
                        <td><button type="button" onClick={() => handleremove(i)}>Delete</button><button type="button" onClick={() => handleedit(i)}>Edit</button></td>
                    </tr>
                ))}
            </tbody>

        </table>
    </>

    
  )
}

export default Registration