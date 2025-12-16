import {createContext, useReducer } from 'react';
export const TodoContext =createContext({});


const TodoContextProvider =({children})=>{
    const reducer =(state,action)=>{
        switch(action.type) {
            case "add":
             return[...state,action.data] ;
              break;
            case "delete":
            return state.filter(item => item.id != action.id)
             break;
            default: state;
            break;
        }
    }
    const [items,dispatch]=useReducer(reducer,[])
    return(
        <TodoContext.Provider value ={
            {items,dispatch}
        }>
            {children}
        </TodoContext.Provider>
    )
}
export default TodoContextProvider;