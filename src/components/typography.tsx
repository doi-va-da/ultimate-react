interface TyppographyProps {
  text: string
}

function Typography({ text }: TyppographyProps) {
  return (
    <div className="text-default text-primary font-bold">{text}</div>
  )
}

export default Typography