import React ,{useState,useEffect} from "react";

function TimerComponent() {

    const [seconds,setSeconds] = useState(0);

    useEffect(()=>{
       const intervalId =   setInterval(()=>{
        setSeconds(prevSeconds => prevSeconds + 1);
       },1000);

       return () =>{
        console.log("time to stop")
        clearInterval(intervalId)
       };
    },[]) 

  
return (
    <div>
        <h1>Seconds is {seconds}</h1>
    </div>
);

}

export default TimerComponent;