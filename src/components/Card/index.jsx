import { Link } from 'react-router-dom'
import { Card } from './style'

export default function Post(props) {
  return (
    <Card style={{ backgroundColor: props.background }}>
      <Link to={props.link} style={{ color: props.textColor || 'white' }}>
        <img src={props.img} alt={props.alt} />
        <span>{props.span}</span>
      </Link>
    </Card>
  )
}
