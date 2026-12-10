interface PersonsProps {
  name: string, // required
  age: number,
  colors?: string[], // optional
  onClick?: () => void // optional
}

function Persons({ name, age, colors, onClick }: PersonsProps) {
  return (
    <div onClick={onClick}>
      <h1>Props</h1>
      <br />
      Name: {name} <br />
      Age: {age}
    </div>
  )
}

export default Persons