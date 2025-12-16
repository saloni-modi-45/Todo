
import React from 'react'
import './App.css'
import AddTodo from'./components/AddTodo'
import TodoContextProvider from './Store/TodoStore'
import TodoItems from './components/TodoItems'
const App=()=>{
  return(
    <div className='w-100  text-bg-success p-2 m-4'>
      <h1 className="text-center">My Todo List D
      </h1>

      <TodoContextProvider>
      <AddTodo/>
      <TodoItems/>
      </TodoContextProvider>
    </div>
  )
}

export default App
