import { Link, NavLink } from "react-router";

function Header() {
  return (
    <nav className="navbar navbar-expand navbar-dark app-nav">
      <div className="container">
        <Link className="navbar-brand" to="/">
          TodoList
        </Link>
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <NavLink className="nav-link" to="/" end>
              Home
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/about">
              About
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Header;
