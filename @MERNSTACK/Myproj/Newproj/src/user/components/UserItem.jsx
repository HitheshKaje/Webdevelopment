import { Link } from 'react-router-dom';
import './UserItem.css';

const UserItem = ({ id, image, name, placeCount }) => {
  return (
    <li className="user-item">
      <Link to={`/${id}/places`} className="user-item__content">
        <img
          src={image}
          alt={name}
          className="user-item__image"
        />

        <div className="user-item__info">
          <h2>{name}</h2>
          <p>
            {placeCount} {placeCount === 1 ? 'Place' : 'Places'}
          </p>
        </div>
      </Link>
    </li>
  );
};

export default UserItem;