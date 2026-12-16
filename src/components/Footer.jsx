function Footer() {
  return (
    <footer className="nintentrack-footer mt-auto py-4">
      <div className="container">
        <div className="row align-items-center gy-3 text-center text-md-start">
          <div className="col-12 col-md-6">
            <p className="fw-semibold mb-1">
              <i className="bi bi-controller me-2" aria-hidden="true"></i>
              NintenTrack
            </p>
            <p className="small text-white-50 mb-0">
              Proyecto de gestión de videojuegos Nintendo · 2º DAW.
            </p>
          </div>
          <div className="col-12 col-md-6 text-md-end">
            <p className="small mb-0">
              Datos de videojuegos proporcionados por{' '}
              <a
                href="https://rawg.io/"
                target="_blank"
                rel="noreferrer"
              >
                RAWG API
                <i
                  className="bi bi-box-arrow-up-right ms-1"
                  aria-hidden="true"
                ></i>
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
