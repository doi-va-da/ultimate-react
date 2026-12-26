import React from "react"
import Button from "../../components/button";

/*
 - first render: component render with initial value
 - next render / re-render: component re-render when state update

Type value of javascript:
- Primitive type (nguyên thủy): string, boolean, number, underfined, null, Symbol (tham trị)
Ex so sanh: 
  const a = 1; const b = '1' => a === b -> false

- Non-Primitive type: array, function, object ... (tham chiếu)
Ex so sanh: 
  const a = {}; A
  const b = {}; B
  const c = a; A
  => c === a -> true
*/
function State() {
  const [count, setCount] = React.useState(1); // 1
  const [message, setMessage] = React.useState({
    text: ''
  }); // memory A

  function updateCount() {
    setCount(count + 1); // 2
  }

  function updateMessage() {
    // message.text = 'Tony' + Date.now(); // memory A
    // const newMessage = {
    //   text: '',
    // };
    // setMessage(newMessage)
    // callback function - syntax: arrow function
    // react: updater function
    setMessage(() => {
      return {
        text: 'Tony' + Date.now()
      }
    })
  }
  
  console.log("State render")
  return (
    <div>
      <h1 className="text-3xl">State</h1>
      <br />
      Count: {count} <br />
      Message Text: {message.text} <br />
      <Button className="border cursor-pointer mr-2" text="Update Count" onClick={updateCount} />
      <Button className="border cursor-pointer" text="Update Message" onClick={updateMessage} />
    </div>
  )
}

export default State

/*
const messageObj = {
  author: '',
  message: {
    id: 1,
    text: ''
  }
}

// Update State
setMessage(prevState => ({
  ...prevState,
  message: {
    text: xxx
  }
}))

{
  author: '',
  message: {
    text: xxxx
  },
}


//UI: use messageObj.message.text

*/
