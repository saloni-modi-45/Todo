import React, { useContext } from 'react'
import { TodoContext } from '../Store/TodoStore'



const TodoItems =()=>{

    const {items,dispatch}=useContext(TodoContext)
    const deleteHandler=(id)=>{
        dispatch({
            type:"delete",
            id:id

        })
        
    }
    return(

        items.map(item =>(
            <div key={item.id} className='d-flex justify-content-between rounded
             gap-3 text-bg-light'>
                <h4>{item.name}</h4> 
                <h4>{item.date}</h4>  
                
                <button onClick ={()=> deleteHandler(item.id)} className="btn btn-danger">X</button>           </div>
        ))
       
        
    )
}

export default TodoItems