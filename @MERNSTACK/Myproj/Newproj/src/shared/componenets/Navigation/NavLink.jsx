import './NavLinks.css'
import { NavLink as RouterNavLink } from 'react-router-dom'

const NavLink = () => {
  return (
    <ul className="nav-links">
      <li>
        <RouterNavLink to="/" end>ALL USERS</RouterNavLink>
      </li>
      <li>
        <RouterNavLink to="/u1/places">MY PLACES</RouterNavLink>
      </li>
      <li>
        <RouterNavLink to="/places">ADD PLACE</RouterNavLink>
      </li>
    </ul>
  )
}

export default NavLink