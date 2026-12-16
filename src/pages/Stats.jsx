const summaryCards = [
  { icon: 'bi-collection', label: 'Juegos totales', value: 0 },
  { icon: 'bi-check2-circle', label: 'Completados', value: 0 },
  { icon: 'bi-controller', label: 'Jugando', value: 0 },
  { icon: 'bi-bookmark', label: 'Pendientes', value: 0 },
]

function Stats() {
  return (
    <div className="container">
      <header className="mb-4">
        <span className="badge nintentrack-badge mb-2">
          <i className="bi bi-bar-chart me-1" aria-hidden="true"></i>
          Tu progreso
        </span>
        <h1 className="display-5 fw-bold mb-2">Estadísticas</h1>
        <p className="lead text-body-secondary mb-0">
          Consulta un resumen del estado y la actividad de tu colección.
        </p>
      </header>

      <section
        className="row row-cols-1 row-cols-sm-2 row-cols-xl-4 g-3 mb-4"
        aria-label="Resumen de la colección"
      >
        {summaryCards.map((stat) => (
          <div className="col" key={stat.label}>
            <article className="card h-100 border-0 shadow-sm">
              <div className="card-body p-4">
                <div className="d-flex align-items-center justify-content-between gap-3 mb-3">
                  <h2 className="h6 text-body-secondary fw-semibold mb-0">
                    {stat.label}
                  </h2>
                  <i
                    className={`bi ${stat.icon} fs-3 text-primary`}
                    aria-hidden="true"
                  ></i>
                </div>
                <p className="display-6 fw-bold mb-0">{stat.value}</p>
              </div>
            </article>
          </div>
        ))}
      </section>

      <section className="card nintentrack-welcome shadow-sm" aria-labelledby="activity-title">
        <div className="card-body text-center p-5">
          <i
            className="bi bi-graph-up display-4 text-primary d-block mb-3"
            aria-hidden="true"
          ></i>
          <h2 id="activity-title" className="h4 fw-bold">
            Actividad de tu colección
          </h2>
          <p className="text-body-secondary col-md-8 mx-auto mb-0">
            Las estadísticas y gráficas se calcularán automáticamente a partir
            de los juegos que guardes y del progreso que registres.
          </p>
        </div>
      </section>
    </div>
  )
}

export default Stats
