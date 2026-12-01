import React from 'react'
import Mobile from './Mobile'

function Electronics({mobile}) {
    console.log(mobile);
  return (
    <>
        <h2>Electronics Page</h2>
        <Mobile mobile={mobile}/>
    </>
  )
}

export default Electronics