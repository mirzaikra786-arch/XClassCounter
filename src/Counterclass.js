import React, {useState} from 'react';
export default function Counter(){
    const [count, setCount]=useState(0);

    function handleIncrment(){
        setCount(count+1);
    }

    function handleDecrement(){
        setCount(count-1);
    }
 return(
    <>
    <div>
    <h1 style={{fontFamily:"-apple-system"}}>Counter App</h1>
    <p style={{fontFamily:"-apple-system"}}>Count: {count} </p><br/> 
    <button onClick={handleIncrment}>Increment</button>
    <button onClick={handleDecrement}>Decrement</button>
    </div>
    </>
 );
}