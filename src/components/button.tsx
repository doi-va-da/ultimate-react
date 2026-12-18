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

function Button({ text, ...restProps }) {
  return (
    <button 
      {...restProps}
    >
      { text }
    </button>
  )
}

export default Button