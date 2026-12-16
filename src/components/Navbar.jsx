function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark nintentrack-navbar"
      aria-label="Navegación principal"
    >
      <div className="container">
        <a className="navbar-brand d-flex align-items-center gap-2" href="/">
          <i
            className="bi bi-controller nintentrack-brand-icon"
            aria-hidden="true"
          ></i>
          <span>NintenTrack</span>
        </a>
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
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="/">
                Inicio
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/explorar">
                Explorar
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/coleccion">
                Mi Colección
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/estadisticas">
                Estadísticas
              </a>
            </li>
          </ul>
          <div className="d-flex flex-column flex-lg-row gap-2">
            <a className="btn btn-outline-light" href="/login">
              Iniciar sesión
            </a>
            <a className="btn btn-primary" href="/registro">
              Registro
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
