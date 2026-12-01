// import React from 'react'
// import Electronics from './Electronics'

// function Flipkart({mobile}) {
//     console.log(mobile);
//   return (
//     <>
//         <h2>Welcome to Flipkart</h2>
//         {/* <p>{mobile}</p> */}
//         <Electronics mobile={mobile}/>
//     </>
//   )
// }

import React from 'react'
import Mobile from './Mobile'
function Flipkart() {
    return (
        <>
            <h2>Flipkart Component</h2>
            <Mobile />
        </>
    )
}

export default Flipkart
