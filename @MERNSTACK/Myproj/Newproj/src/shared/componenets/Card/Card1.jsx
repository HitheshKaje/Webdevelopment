import './Card1.css'

const Card1 = (props) => {
  return (
    <div className={`card1 ${props.className || ''}`}>
      {props.children}
    </div>
  )
}

export default Card1