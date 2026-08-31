import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function Practice() {
const [task ,setTask]=useState("");
const [todo,setTodo]=useState([]);
const [editIndex,setEditIndex]=useState("null");
const [isEditing,setIsEditing]=useState(false);
const addtodo =()=>{
    if(task.trim() === "")return;
    setTodo([...todo,task]);
    setTask("");
}
const updatedTodos =()=>{
  const updatedTodos =[...todo];
  updatedTodos[editIndex]=task;
  setTodo(updatedTodos);
  setTask("");
  setEditIndex(null);
  setIsEditing(false)

}
const deleteTodo=(deleteIndex)=>{
  setTodo(
    todo.filter((item, index) => index !== deleteIndex)
  );

};
  return (
    <>
 <div>
    <input type="text" placeholder='enter task' 
    value={task}
     onChange={(e)=>setTask(e.target.value)}/>
       {/* <p>{task}</p> */}
    <button onClick={isEditing? updatedTodos :addtodo}>
      {isEditing ? "Updated" : "Add" }
      
    </button>
 </div>
 <ul>
{todo.map((item,index)=>(
    <li key={index}>{item}
    <button onClick={()=>{
      setTask(item)
      setEditIndex(index)
      setIsEditing(true)
    }}>
Edit
    </button>
    <button onClick={()=>deleteTodo(index)}>Del</button>
    </li>
))}



   
 </ul>
    </>
  )
}

export default Practice
