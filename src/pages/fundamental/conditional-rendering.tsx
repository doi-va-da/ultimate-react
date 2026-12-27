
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

how many way component re-render?
- state changes
- props changes
- parent component re-render
- key changes (case force updated)

Keys have to be unique - when React is differentiating things across renders, keys shouldn’t be the same as something else.
Keys should not be random IDs - if an ID is a random number generated during a render, then your items will have all new keys every time the state in your component changes. That being said, if you generate unique IDs when creating the data, that’s different and okay.
Keys should probably not be just the item’s index - if you plan on changing the order of your list, or adding or deleting items, then the indices will change whenever the list changes, and that will throw React off.
*/

import React from "react";
import Button from "../../components/button";
import styles from './conditional-rendering.module.css';

interface ITodo {
  id: number,
  title: string
}

function ConditionalRendering() {
  const [todos, setTodos] = React.useState<ITodo[]>([]);
  const listTodos = todos.map(todo => (
    <div key={todo.id}>
      Title: {todo.title}
    </div>
  ))
  console.log(';listTodos: ', listTodos)
  const [names, setNames] = React.useState<string[]>(['tony', 'nguyen', 'vu', 'react'])

  function addTodo() {
    const newTodo = {
      id: Date.now(),
      title: 'Tony' + Date.now()
    }
    setTodos(prevState => [...prevState, newTodo]);
  }

  function addName() {
    const newName = 'Tony' + Date.now();
    setNames(prevState => [newName, ...prevState]);
  }
  
  return (
    <>
      <h1 className="text-3xl">ConditionalRendering</h1> <br />
      <Button 
        text="Add Todo"
        // className={`border cursor-pointer ${styles.button_primary}`}
        className={`border cursor-pointer ${styles.button_primary}`}
        onClick={addTodo}
      />
      <br />
      <br />
      
      {todos.length > 0 ? (
        <>
          {todos.map((todo) => (
            <div key={todo.id}>
              Title: {todo.title}
            </div>
          ))}
        </>
      ) : (
        <>
          No data
        </>
      )}

      <br />
      <Button 
        text="Add name"
        className="border cursor-pointer button_primary"
        onClick={addName}
      />

      <h4 className="text-2xl">Demo use index make key</h4>
      {names.map((name, index) => (
        <div key={index}>
          Name: {name}
        </div>
      ))}
    </>
  )
}

export default ConditionalRendering