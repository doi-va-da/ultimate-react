
/* 
&&: xét theo vế trái và phải
- nếu trái là true, nó lấy vế phải
- nếu trái là false, nó lấy vế trái

'tony' && 'vu' ->  vu
'tony' && 'vu' && 'react' ->  'vu' && 'react' -> true && 'react' -> 'react'
'' && 'tony' -> ''
'tony' && '' && 'vu' ->  '' && 'vu' -> ''

||: lấy giá trị truthy đầu tiên
'tony' || 'vu' ->  tony
'' || 'tony' -> tony
'' || 'tony' || 'vu' ->  tony

*/

import React from "react";
import Button from "../../components/button";

interface ITodo {
  id: number,
  title: string
}

function ConditionalRendering() {
  const [todos, setTodos] = React.useState<ITodo[]>([]);

  function addTodo() {
    const newTodo = {
      id: Date.now(),
      title: 'Tony' + Date.now()
    }
    setTodos(prevState => [...prevState, newTodo]);
  }
  
  return (
    <>
      <h1 className="text-3xl">ConditionalRendering</h1> <br />
      <Button 
        text="Add Todo"
        className="border cursor-pointer"
        onClick={addTodo}
      />
      <br />
      {todos.length > 0 ? (
        <>
          {todos.map(todo => (
            <div>
              Title: {todo.title}
            </div>
          ))}
        </>
      ) : (
        <>
          No data
        </>
      )}
    </>
  )
}

export default ConditionalRendering