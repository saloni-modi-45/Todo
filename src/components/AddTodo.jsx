import { useContext, useRef, useState } from "react";
import { TodoContext } from "../Store/TodoStore";


const  AddTodo =()=>{

    const nameRef=useRef(null);
    const dateRef=useRef(null);


    const [name,setName]=useState("");
    const [date,setDate]=useState("");

    const {dispatch}=useContext(TodoContext)

    const  addHandler= () => {
        dispatch({
            type:"add",
            data:{
                id:Math.round(Math.random()*1000),
                name,
                date
            }
        })
        setName("")
        setDate("")
    }
    return(
        <div className=' my-3 d-flex justify-content-between gap-3 '>
            <input  ref={nameRef}
            onChange= {()=>setName(nameRef.current.value)}
            value={name}
            type="text" placeholder="Enter Todo Plan....." 
             className="form-control" />


            <input ref={dateRef}
            onChange={()=> setDate(dateRef.current.value)}
            value={date}
             type="date" 
            className='form-control'/>



            <button onClick ={addHandler}
             className="btn btn-success">Add</button> 
       </div>
    )
}
export default AddTodo