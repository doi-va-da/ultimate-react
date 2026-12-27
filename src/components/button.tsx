// function Button({ text, type, id, className, onClick }) {
//   return (
//     <button 
//       type={type}
//       id={id}
//       className={className}
//       onClick={onClick}
//     >
//       { text }
//     </button>
//   )
// }

// export default Button

function Button({ text, className, ...restProps }) {
  return (
    <button 
      {...restProps}
      className={`button_primary ${className}`}
    >
      { text }
    </button>
  )
}

export default Button