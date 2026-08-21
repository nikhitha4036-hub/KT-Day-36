import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-inner">
        <div className="brand">SmartLogix</div>
        <nav className="nav-links">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "active" : "")}
            end
          >
            Home
          </NavLink>
          <NavLink
            to="/programs"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Programs
          </NavLink>
          <a href="#donate" className="donate">
            Donate
          </a>
        </nav>
      </div>
    </header>
  );
}
