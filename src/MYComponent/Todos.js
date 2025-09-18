import React from 'react'
import {TodoItem} from '../MYComponent/TodoItem';
 export const Todos = ({todos,onDelete}) => {
  let myStyle={
    minHeight:"60vh"
  }
  return (
    <div className='container my-3' style={myStyle}>
      <h3 className='text-center my-3' >Todos List</h3>
      {todos.length===0?"No Todos to Display":
      todos.map((todo)=>{
      return(
        <>
       <TodoItem todo= {todo} onDelete={onDelete}/> <hr/>
       </>
      ) 
      })}
    </div>
  )
}

                         