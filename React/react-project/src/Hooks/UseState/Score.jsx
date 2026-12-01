import React, { useState } from 'react'
import './Score.css'

function Score() {
    const[value,setValue]=useState(0);
    const[wicket,setWicket]=useState(0);

    const[value2,setValue2]=useState(0);
    const[wicket2,setWicket2]=useState(0);

    function Score(val){
        if(wicket<10){
            setValue(value+val);
        }
    }

    function Wicket(){
        if(wicket<10){
            setWicket(wicket+1);
        }
    }

    function Score2(val){
        if(wicket2<10){
            setValue2(value2+val);
        }
    }

    function Wicket2(){
        if(wicket2<10){
            setWicket2(wicket2+1);
        }
    }

    return (
        <>
            <div className='score-box'>
                <center>
                    <h1>Team A</h1>
                    <h2>Runs : {value}</h2>
                    <h2>Wickets : {wicket}</h2>

                    <button onClick={()=>Score(1)}>1 Run</button>
                    <button onClick={()=>Score(2)}>2 Run</button>
                    <button onClick={()=>Score(3)}>3 Run</button>
                    <button onClick={()=>Score(4)}>4 Run</button>
                    <button onClick={()=>Score(6)}>6 Run</button>
                    <button onClick={Wicket}>W</button>

                    {wicket===10 && <h1>All Out!</h1>}
                </center>
            </div>

            <div className='score-box'>
                <center>
                    <h1>Team B</h1>
                    <h2>Runs : {value2}</h2>
                    <h2>Wickets : {wicket2}</h2>

                    <button onClick={()=>Score2(1)}>1 Run</button>
                    <button onClick={()=>Score2(2)}>2 Run</button>
                    <button onClick={()=>Score2(3)}>3 Run</button>
                    <button onClick={()=>Score2(4)}>4 Run</button>
                    <button onClick={()=>Score2(6)}>6 Run</button>
                    <button onClick={Wicket2}>W</button>

                    {wicket2===10 && <h1>All Out!</h1>}
                </center>
            </div>
            <div>
                <center>
                    {wicket==10 && wicket2==10 && (
                    value>value2 ? <h1>Team A Wins!</h1> :
                    value2>value ? <h1>Team B Wins!</h1> :
                    <h1>Match Draw!</h1>
                    )}
                </center>
            </div>
        </>
    )
}

export default Score