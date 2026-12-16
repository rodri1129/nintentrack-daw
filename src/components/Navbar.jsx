import { Link, NavLink } from 'react-router-dom'

const navigationItems = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/explorar', label: 'Explorar' },
  { to: '/coleccion', label: 'Mi Colección' },
  { to: '/estadisticas', label: 'Estadísticas' },
]

function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark nintentrack-navbar"
      aria-label="Navegación principal"
    >
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <i
            className="bi bi-controller nintentrack-brand-icon"
            aria-hidden="true"
          ></i>
          <span>NintenTrack</span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#nintentrackNavigation"
          aria-controls="nintentrackNavigation"
          aria-expanded="false"
          aria-label="Abrir menú de navegación"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="nintentrackNavigation">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            {navigationItems.map((item) => (
              <li className="nav-item" key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `nav-link${isActive ? ' active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="d-flex flex-column flex-lg-row gap-2">
            <Link className="btn btn-outline-light" to="/login">
              Iniciar sesión
            </Link>
            <Link className="btn btn-primary" to="/register">
              Registro
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
