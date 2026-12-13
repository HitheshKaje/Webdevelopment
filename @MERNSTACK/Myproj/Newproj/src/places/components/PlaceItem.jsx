import './PlaceItem.css'
import Card from '../../shared/componenets/Card/Card1';
import Button from '../../shared/componenets/FormElements/Button';
const PlaceItem = (props) => {
  return (
    <li className='place-item'>
        <Card className='place-item__content'>
        <div className='place-item__image'>
      <img src={props.image} alt={props.title} />
      </div>
      <div className='place-item__content'>
        <h3>{props.title}</h3>
        <p>{props.description}</p>
        <p>Created by: {props.creatorId}</p>
      </div>
      <div className='place-item__actions'>

        <Button inverse>View On map</Button>
        <Button to={`/places/${props.id}`}>Edit</Button>
        <Button danger>Delete</Button>
      </div>
      </Card>
    </li>
  )
};

export default PlaceItem