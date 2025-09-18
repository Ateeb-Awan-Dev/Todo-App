import React, { useState } from 'react'

export const AddTodo = ({addTodo}) => {
    const[title,setTitle]=useState("");
    const[desc,setDesc]=useState("");
const Submit=(e)=>{
e.preventDefault();
if(!title || !desc ){
    alert("Title or Description can not be Blank");
}
else{
addTodo(title,desc);
setTitle("");
setDesc("");
}
}

const handleTitle=(e)=>{
  console.log('e',e.target.value)
setTitle(e.target.value)
}

  return (
    <div className='container bg-secondary'>
        <h4 className='text-center my-3'>Add a Todo</h4>
      <form onSubmit={Submit}>
  <div className="mb-3">
    <label htmlFor="title" className="form-label">Todo Title</label>
    <input type="text" value={title} onChange={handleTitle} className="form-control" id="title"aria-describedby="emailHelp" />
  </div>
  <div className="mb-3">
    <label htmlFor="desc" className="form-label">Todo Description</label>
    <input type="text" value={desc} onChange={(e)=>{setDesc(e.target.value)}} className="form-control" id="desc"/>
  </div>
    
  <button type="submit" className="btn btn-success">Add Title</button>
</form>
    </div>
  )
}

// export default AddTodo