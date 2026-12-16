import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <section className="card nintentrack-welcome shadow-sm text-center" aria-labelledby="not-found-title">
            <div className="card-body p-4 p-md-5">
              <i
                className="bi bi-joystick display-4 text-primary d-block mb-3"
                aria-hidden="true"
              ></i>
              <p className="display-1 fw-bold text-primary mb-0">404</p>
              <h1 id="not-found-title" className="h2 fw-bold mb-3">
                ¡Game Over! Nivel no encontrado
              </h1>
              <p className="lead text-body-secondary col-md-9 mx-auto mb-4">
                Parece que esta pantalla no forma parte de tu aventura. Vuelve
                al inicio para continuar explorando tu universo Nintendo.
              </p>
              <Link to="/" className="btn btn-primary btn-lg">
                <i className="bi bi-house-door me-2" aria-hidden="true"></i>
                Volver al inicio
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default NotFound
