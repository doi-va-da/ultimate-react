import Button from "../../components/button"

interface PersonsProps {
  name: string, // required
  age: number,
  colors?: string[], // optional
  onClick?: () => void // optional
  price?: string,
  title?: string,
  component1: React.ReactNode,
}

/*
- destructuring: phân ra từng propertise in object
- rest: lấy tất cả propertise còn lại
- spread: pass dàn trãi các properties
*/

function Persons({ name, age, component1, ...rest }: PersonsProps) {
  console.log('rest: ', rest)
  return (
    <div>
      <h1 className="text-3xl">Props</h1>
      <br />
      Name: {name} <br />
      This is component1: {component1} <br />
      {/* This is component2: <Component2 /> <br /> */}
      <form onSubmit={(e) => {
        e.preventDefault();
        console.log('submit')
      }}>

        <Button 
          id="submit"
          type="button"
          onClick={() => console.log('ok')}
          className="btn-primary"     
          text="Ok"
        />
      </form>
      {/* <Button 
        type="submit"
      /> */}
      {/* Age: {age} <br />
    Price: {price} <br />
    Title: {title} <br /> */}
    </div>
  )
}

export default Persons