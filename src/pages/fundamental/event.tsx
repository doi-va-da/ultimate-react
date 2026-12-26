import React from "react";
import Button from "../../components/button";

function Event() {
  const [count, setCount] = React.useState(1);

  // function re-created on every component re-render
  const updateCount = (number: number) => {
    setCount(prevState => prevState + number + 1)
  }

  console.log('Event render: ', count)
  return (
    <>
      <h1 className="text-3xl">Event</h1>
      Count: {count}
      <Button 
        text="Update Count"
        className="border cursor-pointer"
        onClick={() => updateCount(2)}
      />

    </>
  )
}

export default Event