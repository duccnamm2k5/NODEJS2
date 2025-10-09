import { NavLink } from "react-router-dom";

export default function Header() {
  // Class cho nav link tùy trạng thái active
  const getNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    "nav-link" + (isActive ? " active text-warning fw-bold" : " text-white");

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">
        {/* Logo / Brand */}
        <NavLink to="/" className="navbar-brand fw-bold text-warning">
          Typescript
        </NavLink>

        {/* Toggle button cho mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        {/* Menu links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink to="/" end className={getNavLinkClass}>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/admin/list" className={getNavLinkClass}>
                Admin
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/services" className={getNavLinkClass}>
                Services
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/contact" className={getNavLinkClass}>
                Contact
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
