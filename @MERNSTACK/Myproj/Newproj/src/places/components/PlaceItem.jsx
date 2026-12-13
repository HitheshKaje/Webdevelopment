import { useState } from 'react';
import './PlaceItem.css';
import Card from '../../shared/componenets/Card/Card1';
import Button from '../../shared/componenets/FormElements/Button';
import Modal from '../../shared/componenets/Navigation/UIElements/Modal';
import Map from '../../shared/componenets/Navigation/UIElements/Map';

const PlaceItem = (props) => {
  const [showMap, setShowMap] = useState(false);

  const openMapHandler = () => setShowMap(true);
  const closeMapHandler = () => setShowMap(false);

  return (
    <>
      <Modal
        show={showMap}
        onCancel={closeMapHandler}
        header={props.address || props.title}
        contentClass="place-item__modal-content"
        footerClass="place-item__modal-actions"
        footer={<Button onClick={closeMapHandler}>CLOSE</Button>}
      >
        <div className="map-container">
          <Map center={props.coordinate} zoom={16} />
        </div>
      </Modal>
      <li className="place-item">
        <Card className="place-item__content">
          <div className="place-item__image">
            <img src={props.image} alt={props.title} />
          </div>
          <div className="place-item__info">
            <h3>{props.title}</h3>
            {props.address && <p>{props.address}</p>}
            <p>{props.description}</p>
            <p>Created by: {props.creatorId}</p>
          </div>
          <div className="place-item__actions">
            <Button inverse onClick={openMapHandler}>View On map</Button>
            <Button to={`/places/${props.id}`}>Edit</Button>
            <Button danger>Delete</Button>
          </div>
        </Card>
      </li>
    </>
  );
};

export default PlaceItem;
