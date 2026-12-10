import Persons from "../../components/props";

function Component() {
  const expression1 = 1 + 1; 
  const expression2 = 'tony';

  // readable
  const renderExpression3 = (
    <div>
      <h3>this is tony</h3>
      <h4>this is tony 2</h4>
    </div>
  )

  function gotoDetail() {}
  return (
    <>
      <h1>Component</h1>

      <button className="">Demo JSX</button>
      <br /> 
      Expression1: {expression1} <br />
      Expression2: {expression2} <br />
      Expression3: {renderExpression3} <br />

      <br />
      {/* header */}
      <Persons 
        name="tony" // string
        age={18} // number
        onClick={() => gotoDetail()}
      />

      {/* profile page */}
       <Persons 
        name="tony" // string
        age={18} // number
      />

      <br /> 
      
    </>
  )
}

export default Component