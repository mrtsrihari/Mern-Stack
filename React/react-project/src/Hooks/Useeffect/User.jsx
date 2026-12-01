import { useEffect, useState } from 'react'

function User() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
    .then(response=>response.json())
    .then(data=>setData(data))
  },[])
  

  return (
    <>
      <h2>Display User</h2>
      <table border="1" cellPadding="10" style={{borderCollapse:'collapse',width:'100%'}}>
        <thread>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Username</th>
            <th>email</th>
            <th>website</th>
          </tr>
        
        <tbody>
          {
            data.map((user)=>(
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.website}</td>
              </tr>
            ))
            
          }
          
        </tbody>
        </thread>
      </table>
      {/* {data.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))} */}
    </>
  )
}

export default User
