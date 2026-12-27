import Button from "./components/button";
import State from "./pages/fundamental/state";
import Component from "./pages/fundamental/component";
import ComposeComponent from "./sample-app/compose-component";
import Persons from "./pages/fundamental/props";
import Event from "./pages/fundamental/event";
import ConditionalRendering from "./pages/fundamental/conditional-rendering";
import GenerateBox from "./sample-app/generate-box";

function App() {


  function gotoDetail() {}
  const book = {
    price: 100,
    title: 'spidername'
  }

  return (
    <>
      <Button text="Demo button" />

      <Component />

      <ComposeComponent />

       {/* header */}
      <Persons 
        name="tony" // string
        age={18} // number
        onClick={() => gotoDetail()}
        // price={book.price}
        // title={book.title}
        component1={<Button className="border cursor-pointer" text="Component1" />}
        // component2={Button}
        {...book}
      />

      <State />

      <br />
      <br />

      <Event />

      <br />
      <br />

      <ConditionalRendering />

      <br />
      <br />

      <GenerateBox />

      <br /><br /><br /><br />
    </>
  )
}

export default App
