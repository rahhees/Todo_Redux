import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addtoTask,deleteTask,editTask } from "./assets/Todo";

function App(){
  const [text,setext] = useState('')
  const [editId,setEditId] = useState(null)
    const dispatch = useDispatch();
    const todoos = useSelector((state)=>state.todoos)

 const handleAddOrEdit = () => {
    if (text.trim() === "") return;

    if (editId) {

      dispatch(editTask({ id: editId, newText: text }));
      setEditId(null);
    } else {
   
      dispatch(addtoTask(text));
    }
    setext("");
  };

    return (
      <>
      <input type="text" value={text} onChange={(e)=>setext(e.target.value)}></input>
      <button onClick={handleAddOrEdit}> {editId ? "Update Task" : "Add Task"}</button>
     <ul>
      {
        todoos.map((todo)=><li key={todo.id}>{todo.text}
        <button onClick={()=>dispatch(deleteTask(todo.id))}>deleteTask</button>
        <button onClick={()=>{setext(todo.text);setEditId(todo.id)}}>edit</button>
        </li>)
      }
      </ul>
      
      </>
    )

  }

export default App;