// import Home from "./Home"
// import './App.css'

// function Players(props){
//   console.log(props);
//   console.log(props.data);

//   return (
//     <>
//       <h2>List of Players</h2>
//       {
//         props.data.map((player, value)=>{
//           return(
//             <div className="player" key={value}>
//               <h3>Player Name: {player.name}</h3>
//               <h3>Team: {player.Team}</h3>
//             </div>
//           )
//         })
//       }
//     </>
//   )
// }

// function Data(prop){
//   return(
//     <>
//       <h2>Data Component</h2>
//       <h2>College Name: {prop.obj}</h2>
//     </>
//   )
// }

// function App(){
//   let players_data=[
//     {
//       name:"kohli",
//       Team:"India"
//     },
//     {
//       name:"Dhoni",
//       Team:"India"
//     },
//     {
//       name:"Sachin",
//       Team:"India"
//     }
//   ]

//   return (
//     <div>
//       <h1>This is App component</h1>
//       <h2>js file</h2>
//       <Home/>
//       <Data obj="SECE College" />
//       <Players data={players_data}/>
//     </div>
//   )
// }


// import React from 'react'
// import Flipkart from './Components/Flipkart'
// import Counter from './Hooks/UseState/Counter'

// function App() {

//   const mobile="Iphone 19 Pro";
  
//   return (
//     <>
//       <center>
//         <h1>Welcome to App Component</h1>
//         <hr />
//         <Flipkart mobile={mobile}/>
//         {/* proop drilling useContext Hook */}
//       </center>
//     </>
//   )
  
// }

import React from 'react'
import './App.css'
// import User from './Hooks/Useeffect/User';
// import Mobile from './Components/Mobile'
// import Flipkart from './Components/Flipkart'
// import { MobileContext } from './Components/MobileContext
// import Fetch_Api from './Components/Fetch_Api'
// import Registration from './Components/Registration'
import {BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Registration from './Components/Registration'
import Navbar from './Components/Navbar'

function App() {
    // const mobile = "Iphone 19 Pro";

    return (
        <>
            <center>
                <h1>Welcome to App Component</h1>

                {/* <MobileContext.Provider value={mobile}>
                    <Flipkart />
                </MobileContext.Provider> */}
                {/* <Fetch_Api/> */}
                {/* <Registration/> */}
                <hr />
                <BrowserRouter>
                <Navbar/>
                    <Routes>
                        <Route path='/home' element={<Home/>} />
                        <Route path='/about' element={<About/>} />
                        <Route path='/contact' element={<Contact/>} />
                        <Route path='/register' element={<Registration/>} />
                    </Routes>
                </BrowserRouter>

            </center>
        </>
    )
}


export default App