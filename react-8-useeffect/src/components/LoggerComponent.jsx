import React ,{useState,useEffect} from "react";

function LoggerComponent() {

    const [count,setCount] = useState(0);

    useEffect(()=>{
        console.log("Component rendered or count changed",count)
         alert("child count is updated",count)
    },[count])

return (
    <div>
        <h1>Count is {count}</h1>
        <button onClick={()=>setCount(count+1)}>Increment</button>
    </div> 
);
 
}

export default LoggerComponent;