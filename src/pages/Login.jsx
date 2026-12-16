import { Link } from 'react-router-dom'

function Login() {
  const handleSubmit = (event) => {
    event.preventDefault()
  }

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-5">
          <section className="card nintentrack-welcome shadow-sm" aria-labelledby="login-title">
            <div className="card-body p-4 p-md-5">
              <div className="text-center mb-4">
                <i
                  className="bi bi-person-circle display-4 text-primary d-block mb-2"
                  aria-hidden="true"
                ></i>
                <h1 id="login-title" className="h2 fw-bold mb-2">
                  Iniciar sesión
                </h1>
                <p className="text-body-secondary mb-0">
                  Accede a tu colección de NintenTrack.
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="login-email" className="form-label fw-semibold">
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="login-email"
                    name="email"
                    autoComplete="email"
                    placeholder="nombre@ejemplo.com"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label htmlFor="login-password" className="form-label fw-semibold">
                    Contraseña
                  </label>
                  <input
                    type="password"
                    className="form-control"
                    id="login-password"
                    name="password"
                    autoComplete="current-password"
                    placeholder="Introduce tu contraseña"
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  <i className="bi bi-box-arrow-in-right me-2" aria-hidden="true"></i>
                  Iniciar sesión
                </button>
              </form>

              <p className="small text-body-secondary text-center mt-3 mb-0">
                La autenticación se conectará con Firebase Auth.
              </p>
            </div>
            <div className="card-footer bg-white border-top-0 text-center pb-4">
              <p className="mb-0">
                ¿Aún no tienes cuenta?{' '}
                <Link to="/register" className="fw-semibold">
                  Crear cuenta
                </Link>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default Login
