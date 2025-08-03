import React,{useState} from 'react'

function Counter(props){
    const [count,setCount] = useState(0);

    return (
    <div>
        <h3>{props.info}</h3>
        <h2>{count}</h2>
        <button id ='btn' onClick ={()=>{setCount(count+1)}}>Click me</button>
        <h2>{props.value}</h2>
        <button id = 'btn2' onClick={props.handleClick}></button>
        {props.children}

        <p>{props.name}</p>
        {/*  state lifting */}
        <input type="text" onChange={(evt)=>{props.setName(evt.target.value)}}></input>
    </div>
    );
}

export default Counter;
