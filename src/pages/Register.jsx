import { Link } from 'react-router-dom'

function Register() {
  const handleSubmit = (event) => {
    event.preventDefault()
  }

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-5">
          <section className="card nintentrack-welcome shadow-sm" aria-labelledby="register-title">
            <div className="card-body p-4 p-md-5">
              <div className="text-center mb-4">
                <i
                  className="bi bi-person-plus display-4 text-primary d-block mb-2"
                  aria-hidden="true"
                ></i>
                <h1 id="register-title" className="h2 fw-bold mb-2">
                  Crear cuenta
                </h1>
                <p className="text-body-secondary mb-0">
                  Empieza a organizar tu universo Nintendo.
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="register-name" className="form-label fw-semibold">
                    Nombre de usuario
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="register-name"
                    name="displayName"
                    autoComplete="name"
                    placeholder="Tu nombre de jugador"
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="register-email" className="form-label fw-semibold">
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="register-email"
                    name="email"
                    autoComplete="email"
                    placeholder="nombre@ejemplo.com"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label htmlFor="register-password" className="form-label fw-semibold">
                    Contraseña
                  </label>
                  <input
                    type="password"
                    className="form-control"
                    id="register-password"
                    name="password"
                    autoComplete="new-password"
                    aria-describedby="password-help"
                    placeholder="Crea una contraseña segura"
                    minLength={6}
                    required
                  />
                  <div id="password-help" className="form-text">
                    Utiliza al menos 6 caracteres.
                  </div>
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  <i className="bi bi-person-check me-2" aria-hidden="true"></i>
                  Registrarme
                </button>
              </form>

              <p className="small text-body-secondary text-center mt-3 mb-0">
                La autenticación se conectará con Firebase Auth.
              </p>
            </div>
            <div className="card-footer bg-white border-top-0 text-center pb-4">
              <p className="mb-0">
                ¿Ya tienes cuenta?{' '}
                <Link to="/login" className="fw-semibold">
                  Inicia sesión
                </Link>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default Register
