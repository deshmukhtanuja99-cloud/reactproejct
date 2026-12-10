import React, { useState } from 'react'

const Todolistapp = () => {

    const[task,setTask]=useState(""); 
    const[tasks ,setTasks]=useState([]);

    function addTask()
    {
       setTasks([...tasks,task]) ;
       setTask("");
    }

    function deletetask(index)
    {
        const newtasks= tasks.filter((Demo,i)=>{
             
            return i!==index
        });
        setTasks( newtasks);
    }
  return (
    <div>
      <h1>TO-DO-LIST APP</h1>
      <input  type='text'
            value={task}
      onChange={(e)=> setTask(e.target.value)}
      />
<button onClick={addTask}>add</button>

{
   tasks.map((element,index) =>(
    <div key={index}>
    <h3 > {element}</h3>
     <button onClick={()=> deletetask(index)}>delete</button>
</div>

))}
    </div>
  )
}

export default Todolistapp
