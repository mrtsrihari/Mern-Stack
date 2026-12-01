import React, { useState } from 'react';
import { z } from 'zod'

function Contact() {

  const [formdata, setformdata] = useState({
    username: '',
    email: '',
    number: ''
  });

  const schema = z.object({
    username: z.string().min(3, "Must be 3 characters").regex(/^[A-Za-z]+$/, "Only alphabets are allowed"),
    email: z.string().email("Enter Valid Email"),
    number: z.string().regex(/^[0-9]{10}$/, "Add Valid 10 Digit Number")
  })

  const [error, seterror] = useState([])

  function handlesubmit(e) {
    e.preventDefault();
    const result = schema.safeParse(formdata);
    // console.log(result);

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      console.log(fieldErrors);
      seterror(fieldErrors);
      return;
    }

    seterror({})
    setusers([...user, formdata])
    
  }

  return (
    <>
      <h2>Welcome to Contact</h2>
      <h2>Validation Form</h2>

      <form action="" onSubmit={handlesubmit}>
        <input
          type="text"
          placeholder='Enter Your Name'
          value={formdata.username}
          onChange={(e) => setformdata({...formdata, username: e.target.value})}
          
        />
        {error.username && (<p>{error.username[0]}</p>)}
        <br />

        <input type="text" 
        placeholder='Enter email'
        />
        <br />

        <input type="text" 
        placeholder='Enter Number' 
        />

        <button type='submit'>Submit</button>
      </form>
    </>
  )
}

export default Contact