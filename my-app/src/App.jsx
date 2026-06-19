import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [task, setTask] = useState("");
   const [todo, setTodo] = useState([]);
   const [editIndex,setEditIndex]= useState(null);
   const [isEditing ,setIsEditing]= useState(false);
   const addtodo =()=>{
    // console.log("clicked")
   setTodo([...todo,task])
   setTask("")
   }
   const updateTodo = () => {
  const updatedTodos = [...todo];

  updatedTodos[editIndex] = task;

  setTodo(updatedTodos);

  setTask("");
  setEditIndex(null);
  setIsEditing(false);
};
const deleteTodo = (index)=>{
setTodo(todo.filter((item,index)=>
    index !==index
  ))
};

  return (
    <>
   <div>
    <h1>Todo</h1>
    <input type="text" placeholder='Enter task'
    value={task}
    onChange={(e)=>setTask( e.target.value)}
    />
    {/* <p>{task}</p> */}

<button onClick={isEditing ? updateTodo : addtodo}>
  {isEditing ? "Update" : "Add"}
</button>

<ul>
  {todo.map((item, index) => (
    <li key={index}>
      {item}

      <button onClick={() => {
        setTask(item);
        setEditIndex(index);
        setIsEditing(true);
      }}>
        Edit
      </button>

     <button onClick={() => deleteTodo(index)}>
  Delete
</button>
    </li>
  ))}
</ul>
   </div>
    </>
  )
}

export default App
