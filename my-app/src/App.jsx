import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { UserContext } from"./UserContext";

function App() {
  const [user, setUser] = useState("sania");
   const [task, setTask] = useState("");
   const [todo, setTodo] = useState([]);
   const [editIndex,setEditIndex]= useState(null);
   const [isEditing ,setIsEditing]= useState(false);
   const addtodo =()=>{
    // console.log("clicked") 
     if (task.trim() === "") return;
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

const deleteTodo = (deleteIndex) => {
  setTodo(
    todo.filter((item, index) => index !== deleteIndex)
  );
};
  return (
    <>
   <div>
    <UserContext.Provider value={user}>
      <h1>{user}</h1>
    <button onClick={()=>setUser("sani")}>change user</button>
    </UserContext.Provider>
    <h1>Todo</h1>
    <input type="text" placeholder='Enter task'
    value={task}
    onChange={(e)=>setTask( e.target.value)}
    style={{
    width: "30%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    outline: "none",
  }}/>
    {/* <p>{task}</p> */}

<button onClick={ isEditing ? updateTodo : addtodo }  
style={{
    marginLeft: "8px",
    padding: "10px",
    border: "none",
    borderRadius: "6px",
    background: "#4cafef",
    color: "white",
    cursor: "pointer",
  }}>
  {isEditing ? "Update" : "Add"}
  
</button>

<ul  
style={{
    listStyle: "none",
    padding: "0",
    marginTop: "20px",
  }}>
  {todo.map((item, index) => (
    <li   
   key={index}>
      {item}
      
      <button onClick={() => {
        setTask(item);
        setEditIndex(index);
        setIsEditing(true);
      }}  style={{marginRight:"10px"}}
 >
        Edit
      </button>

 <button onClick={() => deleteTodo(index)} >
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
