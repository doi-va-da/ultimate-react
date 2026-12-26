import SimpleModal from "../../components/simple-modal";


/*
Stateless Component
- Pure Component/Presentation Component/Stateless component
- just only present the props.
- don’t need a state.
- reuse code. 
*/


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

  return (
    <>
      <h1 className="text-3xl">Component</h1>

      <button className="">Demo JSX</button>
      <br /> 
      Expression1: {expression1} <br />
      Expression2: {expression2} <br />
      Expression3: {renderExpression3} <br />

      <br />

      <h2 className="text-3xl">Modal</h2>

     <SimpleModal 
        okText="Submit" 
        cancelText="Cancel"
        title="Add Favourite"
        // content={
        //   <>
        //     <label>Email</label>
        //     <input type="text" className="border" />
        //     <div>
        //       dasdasdasdas
        //     </div>
        //     <div>dasdasdsdas</div>
        //   </>
        // }
      >
        <label>Email</label>
        <input type="text" className="border" />
        <div>
          dasdasdasdas
        </div>
        <div>dasdasdsdas</div>
      </SimpleModal>

      <br /> 
      
    </>
  )
}

export default Component