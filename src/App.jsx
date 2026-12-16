import Footer from './components/Footer.jsx'
import Navbar from './components/Navbar.jsx'

function App() {
  return (
    <>
      <Navbar />
      <main className="flex-grow-1 py-5">
        <div className="container">
          <section
            className="row justify-content-center"
            aria-labelledby="welcome-title"
          >
            <div className="col-12 col-lg-10 col-xl-8">
              <div className="card nintentrack-welcome shadow-sm">
                <div className="card-body p-4 p-md-5 text-center">
                  <span className="badge nintentrack-badge mb-3">
                    <i
                      className="bi bi-stars me-1"
                      aria-hidden="true"
                    ></i>
                    Tu universo Nintendo
                  </span>
                  <h1 id="welcome-title" className="display-5 fw-bold mb-3">
                    Bienvenido a <span className="text-primary">NintenTrack</span>
                  </h1>
                  <p className="lead mb-4">
                    Gestiona tu colección, organiza tus juegos pendientes y
                    redescubre los catálogos de tus consolas Nintendo.
                  </p>
                  <div
                    className="d-flex flex-wrap justify-content-center gap-2"
                    aria-label="Funciones principales"
                  >
                    <span className="badge text-bg-light border p-2">
                      <i
                        className="bi bi-collection text-primary me-1"
                        aria-hidden="true"
                      ></i>
                      Colección
                    </span>
                    <span className="badge text-bg-light border p-2">
                      <i
                        className="bi bi-bookmark text-primary me-1"
                        aria-hidden="true"
                      ></i>
                      Juegos pendientes
                    </span>
                    <span className="badge text-bg-light border p-2">
                      <i
                        className="bi bi-bar-chart text-primary me-1"
                        aria-hidden="true"
                      ></i>
                      Estadísticas
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default App
