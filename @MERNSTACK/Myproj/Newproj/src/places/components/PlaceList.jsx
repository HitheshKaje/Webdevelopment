
import './PlaceList.css'
import Card from '../../shared/componenets/Card/Card1';
import Button from '../../shared/componenets/FormElements/Button';
import PlaceItem from './PlaceItem'
const PlaceList = (props) => {
  if (props.items.length === 0) {
    return (
      <div className='place-list center'>
        <Card>
          <h2>No places found.</h2>
          <p style={{ color: '#b8b8c6', margin: '0.5rem 0 1.25rem' }}>
            Maybe create one?
          </p>
          <Button to='/places'>Share Place</Button>
        </Card>
      </div>
    )
  }

  return (
    <ul className='place-list'>
      {props.items.map(place => (
        <PlaceItem
          key={place.id}
          id={place.id}
          image={place.imageUrl}
          title={place.title}
          description={place.description}
          address={place.address}
          creatorId={place.creator}
          coordinate={place.location}
        />
      ))}
    </ul>
  )
};

export default PlaceList