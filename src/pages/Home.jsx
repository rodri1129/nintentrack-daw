import { Link } from 'react-router-dom'

const features = [
  {
    icon: 'bi-search',
    title: 'Explora el catálogo',
    description:
      'Descubre juegos de las consolas Nintendo y encuentra tu próxima aventura gracias a RAWG API.',
  },
  {
    icon: 'bi-collection',
    title: 'Organiza tu colección',
    description:
      'Guarda tus juegos, elige su consola y clasifícalos como pendientes, en curso o completados.',
  },
  {
    icon: 'bi-bar-chart',
    title: 'Consulta tu progreso',
    description:
      'Visualiza de un vistazo el estado de tu colección y tus estadísticas como jugador.',
  },
]

function Home() {
  return (
    <div className="container">
      <section
        className="card nintentrack-welcome shadow-sm mb-5"
        aria-labelledby="home-title"
      >
        <div className="card-body p-4 p-md-5 text-center">
          <span className="badge nintentrack-badge mb-3">
            <i className="bi bi-stars me-1" aria-hidden="true"></i>
            Tu universo Nintendo
          </span>
          <h1 id="home-title" className="display-4 fw-bold mb-3">
            Bienvenido a <span className="text-primary">NintenTrack</span>
          </h1>
          <p className="lead col-lg-9 mx-auto mb-4">
            Gestiona tu colección, organiza tus juegos pendientes y redescubre
            los catálogos de tus consolas Nintendo desde un único lugar.
          </p>
          <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
            <Link to="/explorar" className="btn btn-primary btn-lg">
              <i className="bi bi-search me-2" aria-hidden="true"></i>
              Explorar juegos
            </Link>
            <Link to="/coleccion" className="btn btn-outline-primary btn-lg">
              <i className="bi bi-collection me-2" aria-hidden="true"></i>
              Mi Colección
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="features-title">
        <div className="text-center mb-4">
          <h2 id="features-title" className="h2 fw-bold">
            Todo tu backlog, bajo control
          </h2>
          <p className="text-body-secondary mb-0">
            Herramientas sencillas para disfrutar más y organizar mejor.
          </p>
        </div>
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {features.map((feature) => (
            <div className="col" key={feature.title}>
              <article className="card h-100 border-0 shadow-sm text-center">
                <div className="card-body p-4">
                  <div className="display-5 text-primary mb-3">
                    <i
                      className={`bi ${feature.icon}`}
                      aria-hidden="true"
                    ></i>
                  </div>
                  <h3 className="h5 card-title fw-bold">{feature.title}</h3>
                  <p className="card-text text-body-secondary mb-0">
                    {feature.description}
                  </p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
